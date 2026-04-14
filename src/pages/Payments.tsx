import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Download, FileDown, ArrowUpRight } from 'lucide-react';
import './Payments.css';

const monthlyData = [
  { month: 'Nov', amount: 38000 },
  { month: 'Dec', amount: 52000 },
  { month: 'Jan', amount: 61000 },
  { month: 'Feb', amount: 47000 },
  { month: 'Mar', amount: 74000 },
  { month: 'Apr', amount: 68000 },
];

const PAYMENTS = [
  { id: 1,  student: 'Arjun Kumar',   phone: '+91 98765 43210', amount: '₹5,000',  method: 'UPI',         date: '2025-04-06', status: 'SUCCESS' },
  { id: 2,  student: 'Radha Gowda',   phone: '+91 87654 32109', amount: '₹12,000', method: 'NetBanking',  date: '2025-04-05', status: 'SUCCESS' },
  { id: 3,  student: 'Arun Nair',     phone: '+91 65432 10987', amount: '₹8,500',  method: 'Card',        date: '2025-04-05', status: 'PENDING' },
  { id: 4,  student: 'Riya Sharma',   phone: '+91 54321 09876', amount: '₹5,000',  method: 'UPI',         date: '2025-04-04', status: 'SUCCESS' },
  { id: 5,  student: 'Dev Krishnan',  phone: '+91 43210 98765', amount: '₹3,500',  method: 'UPI',         date: '2025-04-03', status: 'REFUNDED' },
  { id: 6,  student: 'Ananya Devi',   phone: '+91 88776 65544', amount: '₹5,000',  method: 'Card',        date: '2025-04-02', status: 'SUCCESS' },
  { id: 7,  student: 'Kiran Murthy',  phone: '+91 77665 54433', amount: '₹10,000', method: 'NetBanking',  date: '2025-04-01', status: 'FAILED'  },
  { id: 8,  student: 'Neha Singh',    phone: '+91 66554 43322', amount: '₹5,000',  method: 'UPI',         date: '2025-03-31', status: 'SUCCESS' },
];

const metrics = [
  { label: 'Total Collected', value: '₹2,45,000', change: '+18%', color: '#1D9E75', bg: '#f0fdf4' },
  { label: 'This Month',      value: '₹68,000',   change: '+9%',  color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Pending',         value: '₹12,000',   change: '2',    color: '#f97316', bg: '#fff7ed' },
  { label: 'Refunded',        value: '₹3,500',    change: '1',    color: '#ef4444', bg: '#fef2f2' },
];

const methodClass: Record<string, string> = {
  'UPI': 'method-upi', 'Card': 'method-card', 'NetBanking': 'method-net',
};

const statusClass: Record<string, string> = {
  'SUCCESS': 'pay-success', 'PENDING': 'pay-pending', 'REFUNDED': 'pay-refunded', 'FAILED': 'pay-failed',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        <p style={{ color: '#1D9E75' }}>₹{payload[0].value.toLocaleString('en-IN')}</p>
      </div>
    );
  }
  return null;
};

export default function Payments() {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo,   setDateTo]   = useState('');
  const [method,   setMethod]   = useState('All Methods');
  const [status,   setStatus]   = useState('All Status');

  const filtered = PAYMENTS.filter(p => {
    const matchMethod = method === 'All Methods' || p.method === method;
    const matchStatus = status === 'All Status'  || p.status === status;
    return matchMethod && matchStatus;
  });

  return (
    <div className="payments-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payments</h1>
          <p className="page-subtitle">Fee collection analytics & transaction history</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline btn-sm" id="export-excel-btn">
            <FileDown size={15} /> Export to Excel
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="metrics-grid pay-metrics">
        {metrics.map(m => (
          <div key={m.label} className="metric-card card">
            <div className="metric-card-top">
              <div className="metric-icon" style={{ background: m.bg }}>
                <span className="pay-metric-icon" style={{ color: m.color }}>₹</span>
              </div>
              <span className="metric-change positive">
                <ArrowUpRight size={13} /> {m.change}
              </span>
            </div>
            <div className="metric-value" style={{ color: m.color }}>{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="card chart-card" style={{ marginBottom: 20 }}>
        <div className="chart-card-header">
          <h2 className="chart-title">Monthly Collection (Last 6 Months)</h2>
          <span className="chart-subtitle">₹ in INR</span>
        </div>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={monthlyData} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
            <Bar dataKey="amount" fill="#1D9E75" radius={[6,6,0,0]} name="Collection" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="pay-filters card">
        <div className="pay-filter-group">
          <label className="pay-filter-label">From</label>
          <input id="date-from" type="date" className="form-input pay-date-input" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
        </div>
        <div className="pay-filter-group">
          <label className="pay-filter-label">To</label>
          <input id="date-to" type="date" className="form-input pay-date-input" value={dateTo} onChange={e => setDateTo(e.target.value)} />
        </div>
        <select id="method-filter" className="form-select pay-select" value={method} onChange={e => setMethod(e.target.value)}>
          {['All Methods', 'UPI', 'Card', 'NetBanking'].map(m => <option key={m}>{m}</option>)}
        </select>
        <select id="pay-status-filter" className="form-select pay-select" value={status} onChange={e => setStatus(e.target.value)}>
          {['All Status', 'SUCCESS', 'PENDING', 'REFUNDED', 'FAILED'].map(s => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-ghost btn-sm" id="clear-pay-filters" onClick={() => { setMethod('All Methods'); setStatus('All Status'); setDateFrom(''); setDateTo(''); }}>
          Clear
        </button>
      </div>

      {/* Transaction Table */}
      <div className="card table-card">
        <div className="table-card-header">
          <h2 className="chart-title">Transactions ({filtered.length})</h2>
        </div>
        <div className="table-wrap">
          <table className="leads-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Parent Phone</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="lead-name-cell">
                      <div className="lead-avatar">{p.student.charAt(0)}</div>
                      <span>{p.student}</span>
                    </div>
                  </td>
                  <td className="text-secondary">{p.phone}</td>
                  <td><strong>{p.amount}</strong></td>
                  <td><span className={`method-badge ${methodClass[p.method]}`}>{p.method}</span></td>
                  <td className="text-secondary">{new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td><span className={`pay-status-badge ${statusClass[p.status]}`}>{p.status}</span></td>
                  <td>
                    <button className="action-btn" title="Download Receipt" id={`receipt-${p.id}`}>
                      <Download size={15} />
                    </button>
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
