import { useState, useMemo } from 'react';
import { Search, Upload, Download, Eye, Phone, MessageCircle, ChevronLeft, ChevronRight, Filter, Trash2, X } from 'lucide-react';
import { useLeads } from '../hooks/useLeads';
import { useDeleteLead } from '../hooks/useDeleteLead';
import { useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { formatError } from '../utils/errorFormatter';
import { formatDateShort } from '../utils/dateUtils';
import { toDateString } from '../utils/dateUtils';
import type { Lead } from '../types';
import './Leads.css';

const STATUS_OPTIONS  = ['All Status', 'NEW', 'ENGAGED', 'INTERESTED', 'FORM SENT', 'APPOINTED', 'ADMITTED', 'COLD'];
const AREA_OPTIONS    = ['All Areas', 'Koramangala', 'Whitefield', 'HSR Layout', 'Indiranagar', 'Marathahalli', 'JP Nagar', 'Hebbal', 'Yelahanka'];
const TEACHER_OPTIONS = ['All Teachers', 'Priya T.', 'Anand M.', 'Kavya S.', 'Ravi K.'];

const statusClass: Record<string, string> = {
  'NEW': 'badge-new', 'ENGAGED': 'badge-engaged', 'INTERESTED': 'badge-interested',
  'FORM SENT': 'badge-form-sent', 'APPOINTED': 'badge-appointed',
  'ADMITTED': 'badge-admitted', 'COLD': 'badge-cold',
};

export default function Leads() {
  const [search,  setSearch]  = useState('');
  const [status,  setStatus]  = useState('All Status');
  const [area,    setArea]    = useState('All Areas');
  const [teacher, setTeacher] = useState('All Teachers');
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newLead, setNewLead] = useState({ parentName: '', phone: '', childName: '', childAge: '', area: '', pincode: '' });
  const [formErrors, setFormErrors] = useState<{parentName?: string, phone?: string}>({});

  const { data, isLoading, isError, error } = useLeads({ status, area, page });
  const { mutate: deleteLead } = useDeleteLead();
  const queryClient = useQueryClient();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('schoolId', api.getSchoolId() as string);

    try {
      await axiosInstance.post('/leads/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Invalidate queries so that the table reloads the fresh data
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      alert('Leads uploaded successfully!');
    } catch (err: any) {
      console.error('Upload failed', err);
      alert('Failed to upload leads: ' + (err.response?.data?.message || err.message));
    } finally {
      setIsUploading(false);
      e.target.value = ''; // reset file input
    }
  };

  const handleAddLead = async () => {
    // Validation
    const errors: any = {};
    if (!newLead.parentName.trim()) errors.parentName = "Parent Name is required";
    if (!newLead.phone.trim()) errors.phone = "Phone number is required";
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    try {
      const payload = {
        ...newLead,
        childAge: newLead.childAge ? parseInt(newLead.childAge, 10) : null
      };
      
      const schoolId = api.getSchoolId();
      await axiosInstance.post(`/leads?schoolId=${schoolId}`, payload);
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      setShowAddModal(false);
      setNewLead({ parentName: '', phone: '', childName: '', childAge: '', area: '', pincode: '' });
      alert("Lead added successfully!");
    } catch (err: any) {
      console.error("Failed to add lead", err);
      alert("Failed to add lead: " + (err.response?.data?.message || err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Normalise API shape → display shape
  const leadsData = useMemo(() =>
    (data?.items ?? []).map((l: Lead) => ({
      id:          l.id,
      parent:      l.parentName || 'Unknown',
      phone:       l.phone,
      child:       l.childName || '-',
      age:         l.childAge  || '-',
      area:        l.area      || '-',
      pincode:     l.pincode   || '-',
      status:      l.statusLabel || l.status,
      teacher:     l.assignedToName || 'Unassigned',
      lastContact: toDateString(l.lastContacted) ?? toDateString(l.createdAt) ?? 'N/A',
    })),
  [data]);

  // Client-side filtering for search and teacher (low-cost, avoids extra API calls)
  const filtered = useMemo(() => leadsData.filter(l => {
    const q = search.toLowerCase();
    return (
      (l.parent.toLowerCase().includes(q) || l.phone.includes(q)) &&
      (teacher === 'All Teachers' || l.teacher === teacher)
    );
  }), [leadsData, search, teacher]);

  const totalPages = data?.totalPages ?? 1;
  const total      = data?.total      ?? filtered.length;

  const toggleSelect = (id: string) =>
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const toggleAll = () =>
    setSelected(selected.length === filtered.length ? [] : filtered.map(l => l.id));

  return (
    <div className="leads-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            All Leads
            <span className="leads-count-badge">{total}</span>
          </h1>
          <p className="page-subtitle">Manage and track all parent leads</p>
        </div>
        <div className="page-header-actions">
          <input 
            type="file" 
            accept=".csv" 
            id="csv-upload-input" 
            style={{ display: 'none' }} 
            onChange={handleFileUpload} 
          />
          <button 
            className="btn btn-ghost btn-sm" 
            id="upload-csv-btn" 
            onClick={() => document.getElementById('csv-upload-input')?.click()}
            disabled={isUploading}
          >
            {isUploading ? <span className="login-spinner" style={{width: 12, height: 12, borderWidth: 2, marginRight: 4}} /> : <Upload size={15} />} 
            {isUploading ? 'Uploading...' : 'Upload CSV'}
          </button>
          <button className="btn btn-ghost btn-sm" id="export-leads-btn"><Download size={15} /> Export</button>
          <button className="btn btn-primary btn-sm" id="add-lead-btn" onClick={() => setShowAddModal(true)}>+ Add Lead</button>
        </div>
      </div>

      {/* Filters */}
      <div className="leads-filters card">
        <div className="leads-search-wrap">
          <Search size={16} className="leads-search-icon" />
          <input
            id="leads-search"
            type="text"
            className="leads-search-input"
            placeholder="Search by parent name or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="leads-filter-group">
          <Filter size={14} className="filter-icon" />
          <select id="status-filter"  className="form-select filter-select" value={status}  onChange={e => { setStatus(e.target.value);  setPage(1); }}>
            {STATUS_OPTIONS.map(s  => <option key={s}>{s}</option>)}
          </select>
          <select id="area-filter"    className="form-select filter-select" value={area}    onChange={e => { setArea(e.target.value);    setPage(1); }}>
            {AREA_OPTIONS.map(a    => <option key={a}>{a}</option>)}
          </select>
          <select id="teacher-filter" className="form-select filter-select" value={teacher} onChange={e => { setTeacher(e.target.value); setPage(1); }}>
            {TEACHER_OPTIONS.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Error banner */}
      {isError && (
        <div className="dashboard-error-banner">
          <span>⚠ {formatError(error, 'Failed to load leads')}</span>
        </div>
      )}

      {/* Table */}
      <div className="card table-card">
        {isLoading ? (
          <div className="leads-empty" role="status" aria-live="polite">
            <div className="leads-empty-icon" aria-hidden="true">⏳</div>
            <h3 className="leads-empty-title">Loading leads...</h3>
          </div>
        ) : filtered.length === 0 ? (
          <div className="leads-empty">
            <div className="leads-empty-icon">🔍</div>
            <h3 className="leads-empty-title">No leads found</h3>
            <p className="leads-empty-desc">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <>
            <div className="table-wrap">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th><input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0} onChange={toggleAll} id="select-all-leads" /></th>
                    <th>Parent</th><th>Child</th><th>Area / Pincode</th>
                    <th>Status</th><th>Assigned To</th><th>Last Contacted</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(lead => (
                    <tr key={lead.id} className={selected.includes(lead.id) ? 'selected' : ''}>
                      <td><input type="checkbox" checked={selected.includes(lead.id)} onChange={() => toggleSelect(lead.id)} id={`select-lead-${lead.id}`} /></td>
                      <td>
                        <div className="lead-name-cell">
                          <div className="lead-avatar">{lead.parent.charAt(0)}</div>
                          <div>
                            <div className="lead-parent-name">{lead.parent}</div>
                            <div className="lead-phone">{lead.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="lead-parent-name">{lead.child}</div>
                        <div className="lead-phone">{lead.age} yrs old</div>
                      </td>
                      <td>
                        <div className="lead-parent-name">{lead.area}</div>
                        <div className="lead-phone">{lead.pincode}</div>
                      </td>
                      <td><span className={`badge ${statusClass[lead.status] || 'badge-new'}`}>{lead.status}</span></td>
                      <td className="text-secondary">{lead.teacher}</td>
                      <td className="text-secondary">{formatDateShort(lead.lastContact)}</td>
                      <td>
                        <div className="action-btns">
                          <button className="action-btn" title="View" aria-label={`View lead ${lead.parent}`} id={`view-${lead.id}`}><Eye size={15} /></button>
                          <button className="action-btn" title="Call" aria-label={`Call ${lead.parent}`} id={`call-${lead.id}`}><Phone size={15} /></button>
                          <button className="action-btn green" title="WhatsApp" aria-label={`WhatsApp ${lead.parent}`} id={`wa-${lead.id}`}><MessageCircle size={15} /></button>
                          <button
                            className="action-btn"
                            title="Delete"
                            aria-label={`Delete lead ${lead.parent}`}
                            id={`delete-${lead.id}`}
                            onClick={() => {
                              if (window.confirm(`Delete lead for ${lead.parent}?`)) {
                                deleteLead(lead.id);
                              }
                            }}
                            style={{ color: '#ef4444' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <span className="pagination-info">
                Page {page} of {totalPages} &mdash; {total} leads
              </span>
              <div className="pagination-btns">
                <button className="pagination-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)} id="prev-page-btn"><ChevronLeft size={16} /></button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button key={n} className={`pagination-btn ${n === page ? 'active' : ''}`} onClick={() => setPage(n)} id={`page-${n}-btn`}>{n}</button>
                ))}
                <button className="pagination-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)} id="next-page-btn"><ChevronRight size={16} /></button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content fade-in" style={{maxWidth: '400px'}}>
            <div className="modal-header">
              <h3 style={{margin: 0, fontSize: '18px', fontWeight: 600}}>Add New Lead</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body" style={{padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px'}}>
              <div>
                <label className="form-label" style={{fontSize: '12px', fontWeight: 600, marginBottom: '4px', display: 'block'}}>Parent Name *</label>
                <input 
                  className="form-input" 
                  style={{width: '100%', padding: '10px', borderRadius: '6px', border: formErrors.parentName ? '1px solid #ef4444' : '1px solid #e5e7eb'}}
                  value={newLead.parentName}
                  onChange={e => { setFormErrors(p => ({...p, parentName: undefined})); setNewLead(p => ({...p, parentName: e.target.value})) }}
                />
                {formErrors.parentName && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{formErrors.parentName}</span>}
              </div>
              <div>
                <label className="form-label" style={{fontSize: '12px', fontWeight: 600, marginBottom: '4px', display: 'block'}}>Phone Number *</label>
                <input 
                  className="form-input" 
                  style={{width: '100%', padding: '10px', borderRadius: '6px', border: formErrors.phone ? '1px solid #ef4444' : '1px solid #e5e7eb'}}
                  value={newLead.phone}
                  onChange={e => { setFormErrors(p => ({...p, phone: undefined})); setNewLead(p => ({...p, phone: e.target.value})) }}
                />
                {formErrors.phone && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{formErrors.phone}</span>}
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <div style={{flex: 1}}>
                  <label className="form-label" style={{fontSize: '12px', fontWeight: 600, marginBottom: '4px', display: 'block'}}>Child Name</label>
                  <input className="form-input" style={{width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e5e7eb'}} value={newLead.childName} onChange={e => setNewLead(p => ({...p, childName: e.target.value}))} />
                </div>
                <div style={{width: '80px'}}>
                  <label className="form-label" style={{fontSize: '12px', fontWeight: 600, marginBottom: '4px', display: 'block'}}>Age</label>
                  <input className="form-input" type="number" style={{width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e5e7eb'}} value={newLead.childAge} onChange={e => setNewLead(p => ({...p, childAge: e.target.value}))} />
                </div>
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <div style={{flex: 1}}>
                  <label className="form-label" style={{fontSize: '12px', fontWeight: 600, marginBottom: '4px', display: 'block'}}>Area</label>
                  <input className="form-input" style={{width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e5e7eb'}} value={newLead.area} onChange={e => setNewLead(p => ({...p, area: e.target.value}))} />
                </div>
                <div style={{width: '100px'}}>
                  <label className="form-label" style={{fontSize: '12px', fontWeight: 600, marginBottom: '4px', display: 'block'}}>Pincode</label>
                  <input className="form-input" style={{width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e5e7eb'}} value={newLead.pincode} onChange={e => setNewLead(p => ({...p, pincode: e.target.value}))} />
                </div>
              </div>
              <button 
                className="btn btn-primary" 
                style={{marginTop: '10px', width: '100%', padding: '12px'}}
                disabled={isSubmitting}
                onClick={handleAddLead}
              >
                {isSubmitting ? 'Saving...' : 'Save Lead'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
