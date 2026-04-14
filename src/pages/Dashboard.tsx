import { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Users, TrendingUp, CalendarCheck, GraduationCap, Eye, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { api } from '../services/api';
import './Dashboard.css';

const weeklyData = [
  { day: 'Mon', leads: 42, admissions: 8 },
  { day: 'Tue', leads: 58, admissions: 12 },
  { day: 'Wed', leads: 35, admissions: 6 },
  { day: 'Thu', leads: 71, admissions: 18 },
  { day: 'Fri', leads: 63, admissions: 14 },
  { day: 'Sat', leads: 89, admissions: 22 },
  { day: 'Sun', leads: 24, admissions: 5 },
];

const donutData = [
  { name: 'New',        value: 320, color: '#9CA3AF' },
  { name: 'Engaged',   value: 245, color: '#3b82f6' },
  { name: 'Interested',value: 342, color: '#f97316' },
  { name: 'Cold',      value: 148, color: '#ef4444' },
  { name: 'Admitted',  value: 190, color: '#1D9E75' },
];

const recentLeads = [
  { id: 1, parent: 'Ramesh Kumar',    phone: '+91 98765 43210', area: 'Koramangala', age: 5,  status: 'INTERESTED', assigned: 'Priya T.' },
  { id: 2, parent: 'Sunitha Gowda',  phone: '+91 87654 32109', area: 'Whitefield',  age: 7,  status: 'ENGAGED',    assigned: 'Anand M.' },
  { id: 3, parent: 'Vikram Reddy',   phone: '+91 76543 21098', area: 'HSR Layout',  age: 4,  status: 'NEW',        assigned: 'Kavya S.' },
  { id: 4, parent: 'Meena Nair',     phone: '+91 65432 10987', area: 'Indiranagar', age: 9,  status: 'ADMITTED',   assigned: 'Priya T.' },
  { id: 5, parent: 'Ajay Sharma',    phone: '+91 54321 09876', area: 'Marathahalli',age: 6,  status: 'FORM SENT',  assigned: 'Ravi K.' },
  { id: 6, parent: 'Divya Krishnan', phone: '+91 43210 98765', area: 'JP Nagar',    age: 11, status: 'APPOINTED',  assigned: 'Anand M.' },
];

const metrics = [
  { label: 'Total Leads',           value: '1,245', change: '+12%', icon: Users,         color: 'blue',   bg: '#eff6ff', iconColor: '#3b82f6' },
  { label: 'Interested',            value: '342',   change: '+8%',  icon: TrendingUp,    color: 'green',  bg: '#f0fdf4', iconColor: '#1D9E75' },
  { label: 'Appointments Today',    value: '12',    change: '+3',   icon: CalendarCheck, color: 'orange', bg: '#fff7ed', iconColor: '#f97316' },
  { label: 'Admissions Confirmed',  value: '89',    change: '+5%',  icon: GraduationCap, color: 'purple', bg: '#f5f3ff', iconColor: '#8b5cf6' },
];

const statusClass: Record<string, string> = {
  'NEW': 'badge-new', 'ENGAGED': 'badge-engaged', 'INTERESTED': 'badge-interested',
  'FORM SENT': 'badge-form-sent', 'APPOINTED': 'badge-appointed',
  'ADMITTED': 'badge-admitted', 'COLD': 'badge-cold',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const schoolId = api.getSchoolId();
        if (!schoolId) {
          throw new Error('School ID not found in session');
        }
        const data = await api.request(`/schools/${schoolId}/dashboard`);
        setDashboardData(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const currentMetrics = dashboardData ? [
    { label: 'Total Leads',           value: dashboardData.totalLeads,           change: '+0%', icon: Users,         color: 'blue',   bg: '#eff6ff', iconColor: '#3b82f6' },
    { label: 'Interested',            value: dashboardData.interestedLeads,      change: '+0%', icon: TrendingUp,    color: 'green',  bg: '#f0fdf4', iconColor: '#1D9E75' },
    { label: 'Appointments Today',    value: dashboardData.appointmentsToday,    change: '+0',  icon: CalendarCheck, color: 'orange', bg: '#fff7ed', iconColor: '#f97316' },
    { label: 'Admissions Confirmed',  value: dashboardData.admissionsConfirmed,  change: '+0%', icon: GraduationCap, color: 'purple', bg: '#f5f3ff', iconColor: '#8b5cf6' },
  ] : metrics;

  const currentLeads = dashboardData && dashboardData.recentLeads && dashboardData.recentLeads.length > 0 
    ? dashboardData.recentLeads.map((l: any) => ({
        id: l.id,
        parent: l.parentName || 'Unknown',
        phone: l.phone,
        area: l.area || 'N/A',
        age: l.childAge || '-',
        status: l.statusLabel || l.status,
        assigned: l.assignedToName || 'Unassigned'
      }))
    : recentLeads;

  return (
    <div className="dashboard-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline btn-sm" id="export-report-btn">Export Report</button>
          <button className="btn btn-primary btn-sm" id="add-lead-btn">+ Add Lead</button>
        </div>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

      {/* Metric Cards */}
      <div className="metrics-grid">
        {currentMetrics.map(({ label, value, change, icon: Icon, bg, iconColor }) => (
          <div key={label} className="metric-card card">
            <div className="metric-card-top">
              <div className="metric-icon" style={{ background: bg }}>
                <Icon size={20} style={{ color: iconColor }} />
              </div>
              <span className="metric-change positive">
                <ArrowUpRight size={13} /> {change}
              </span>
            </div>
            <div className="metric-value">{loading ? '...' : value}</div>
            <div className="metric-label">{label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        {/* Bar Chart */}
        <div className="card chart-card">
          <div className="chart-card-header">
            <h2 className="chart-title">Weekly Leads vs Admissions</h2>
            <span className="chart-subtitle">This week</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData} barGap={4} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
              <Bar dataKey="leads"      name="Leads"      fill="#3b82f6" radius={[4,4,0,0]} />
              <Bar dataKey="admissions" name="Admissions" fill="#1D9E75" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="chart-legend">
            <span className="chart-legend-dot" style={{ background: '#3b82f6' }} /> Leads
            <span className="chart-legend-dot" style={{ background: '#1D9E75', marginLeft: 16 }} /> Admissions
          </div>
        </div>

        {/* Donut Chart */}
        <div className="card chart-card">
          <div className="chart-card-header">
            <h2 className="chart-title">Lead Status Breakdown</h2>
            <span className="chart-subtitle">Total: 1,245</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {donutData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => [value, 'Leads']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-legend">
            {donutData.map(d => (
              <div key={d.name} className="donut-legend-item">
                <span className="chart-legend-dot" style={{ background: d.color }} />
                <span style={{ flex: 1 }}>{d.name}</span>
                <span className="donut-legend-value">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Leads Table */}
      <div className="card table-card">
        <div className="table-card-header">
          <h2 className="chart-title">Recent Leads</h2>
          <a href="/leads" className="table-view-all">View all →</a>
        </div>
        <div className="table-wrap">
          <table className="leads-table">
            <thead>
              <tr>
                <th>Parent Name</th>
                <th>Phone</th>
                <th>Area</th>
                <th>Child Age</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentLeads.map((lead: any) => (
                <tr key={lead.id}>
                  <td>
                    <div className="lead-name-cell">
                      <div className="lead-avatar">{lead.parent.charAt(0)}</div>
                      <span>{lead.parent}</span>
                    </div>
                  </td>
                  <td className="text-secondary">{lead.phone}</td>
                  <td className="text-secondary">{lead.area}</td>
                  <td>{lead.age !== '-' ? `${lead.age} yrs` : '-'}</td>
                  <td><span className={`badge ${statusClass[lead.status] || 'badge-new'}`}>{lead.status}</span></td>
                  <td className="text-secondary">{lead.assigned}</td>
                  <td>
                    <div className="action-btns">
                      <button className="action-btn" title="View" id={`view-lead-${lead.id}`}><Eye size={15} /></button>
                      <button className="action-btn" title="Call" id={`call-lead-${lead.id}`}><Phone size={15} /></button>
                      <button className="action-btn green" title="WhatsApp" id={`wa-lead-${lead.id}`}><MessageCircle size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
