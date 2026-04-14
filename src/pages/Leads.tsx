import { useState, useEffect } from 'react';
import { Search, Upload, Download, Eye, Phone, MessageCircle, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { api } from '../services/api';
import './Leads.css';

// ALL_LEADS mock removed, now fetching from API

const STATUS_OPTIONS = ['All Status', 'NEW', 'ENGAGED', 'INTERESTED', 'FORM SENT', 'APPOINTED', 'ADMITTED', 'COLD'];
const AREA_OPTIONS   = ['All Areas', 'Koramangala', 'Whitefield', 'HSR Layout', 'Indiranagar', 'Marathahalli', 'JP Nagar', 'Hebbal', 'Yelahanka'];
const TEACHER_OPTIONS = ['All Teachers', 'Priya T.', 'Anand M.', 'Kavya S.', 'Ravi K.'];

const statusClass: Record<string, string> = {
  'NEW': 'badge-new', 'ENGAGED': 'badge-engaged', 'INTERESTED': 'badge-interested',
  'FORM SENT': 'badge-form-sent', 'APPOINTED': 'badge-appointed',
  'ADMITTED': 'badge-admitted', 'COLD': 'badge-cold',
};

const PAGE_SIZE = 8;

export default function Leads() {
  const [leadsData, setLeadsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch]   = useState('');
  const [status, setStatus]   = useState('All Status');
  const [area, setArea]       = useState('All Areas');
  const [teacher, setTeacher] = useState('All Teachers');
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage]       = useState(1);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const schoolId = api.getSchoolId();
        if (!schoolId) {
          throw new Error('School ID not found');
        }
        const params = new URLSearchParams({ schoolId });
        if (status !== 'All Status') {
          // Adjust status mapping for API if needed, here we'll just pass it
          params.append('status', status.replace(' ', '_')); // e.g. FORM_SENT
        }
        
        const data = await api.request(`/leads?${params.toString()}`);
        setLeadsData(data.map((l: any) => ({
          id: l.id,
          parent: l.parentName || 'Unknown',
          phone: l.phone,
          child: l.childName || '-',
          age: l.childAge || '-',
          area: l.area || '-',
          pincode: l.pincode || '-',
          status: l.statusLabel || l.status,
          teacher: l.assignedToName || 'Unassigned',
          lastContact: l.lastContacted ? l.lastContacted.split('T')[0] : (l.createdAt ? l.createdAt.split('T')[0] : 'N/A')
        })));
      } catch (err: any) {
        setError(err.message || 'Failed to load leads');
      } finally {
        setLoading(false);
      }
    };
    
    fetchLeads();
  }, [status]); // refetch when status changes

  const filtered = leadsData.filter(l => {
    const q = search.toLowerCase();
    const matchSearch  = l.parent.toLowerCase().includes(q) || l.phone.includes(q);
    const matchStatus  = status === 'All Status'   || l.status  === status;
    const matchArea    = area   === 'All Areas'    || l.area    === area;
    const matchTeacher = teacher === 'All Teachers' || l.teacher === teacher;
    return matchSearch && matchStatus && matchArea && matchTeacher;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = (id: string) =>
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const toggleAll = () =>
    setSelected(selected.length === paginated.length ? [] : paginated.map(l => l.id));

  return (
    <div className="leads-page fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            All Leads
            <span className="leads-count-badge">{leadsData.length}</span>
          </h1>
          <p className="page-subtitle">Manage and track all parent leads</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-ghost btn-sm" id="upload-csv-btn">
            <Upload size={15} /> Upload CSV
          </button>
          <button className="btn btn-ghost btn-sm" id="export-leads-btn">
            <Download size={15} /> Export
          </button>
          <button className="btn btn-primary btn-sm" id="add-lead-btn">+ Add Lead</button>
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
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <div className="leads-filter-group">
          <Filter size={14} className="filter-icon" />
          <select id="status-filter" className="form-select filter-select" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
          </select>
          <select id="area-filter" className="form-select filter-select" value={area} onChange={e => { setArea(e.target.value); setPage(1); }}>
            {AREA_OPTIONS.map(a => <option key={a}>{a}</option>)}
          </select>
          <select id="teacher-filter" className="form-select filter-select" value={teacher} onChange={e => { setTeacher(e.target.value); setPage(1); }}>
            {TEACHER_OPTIONS.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card table-card">
        {paginated.length === 0 ? (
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
                    <th><input type="checkbox" checked={selected.length === paginated.length && paginated.length > 0} onChange={toggleAll} id="select-all-leads" /></th>
                    <th>Parent</th>
                    <th>Child</th>
                    <th>Area / Pincode</th>
                    <th>Status</th>
                    <th>Assigned To</th>
                    <th>Last Contacted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map(lead => (
                    <tr key={lead.id} className={selected.includes(lead.id) ? 'selected' : ''}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selected.includes(lead.id)}
                          onChange={() => toggleSelect(lead.id)}
                          id={`select-lead-${lead.id}`}
                        />
                      </td>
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
                      <td><span className={`badge ${statusClass[lead.status]}`}>{lead.status}</span></td>
                      <td className="text-secondary">{lead.teacher}</td>
                      <td className="text-secondary">{lead.lastContact !== 'N/A' ? new Date(lead.lastContact).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'N/A'}</td>
                      <td>
                        <div className="action-btns">
                          <button className="action-btn" title="View" id={`view-${lead.id}`}><Eye size={15} /></button>
                          <button className="action-btn" title="Call" id={`call-${lead.id}`}><Phone size={15} /></button>
                          <button className="action-btn green" title="WhatsApp" id={`wa-${lead.id}`}><MessageCircle size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination">
              <span className="pagination-info">
                Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} leads
              </span>
              <div className="pagination-btns">
                <button className="pagination-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)} id="prev-page-btn">
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    className={`pagination-btn ${n === page ? 'active' : ''}`}
                    onClick={() => setPage(n)}
                    id={`page-${n}-btn`}
                  >{n}</button>
                ))}
                <button className="pagination-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)} id="next-page-btn">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
