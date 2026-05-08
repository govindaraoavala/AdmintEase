import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}
import { Download, FileDown, ArrowUpRight } from 'lucide-react';
import { usePayments } from '../hooks/usePayments';
import { formatError } from '../utils/errorFormatter';
import { formatDateLong } from '../utils/dateUtils';
import type { PaymentMethod, PaymentStatus } from '../types';
import './Payments.css';

// ── Fallback mock data ────────────────────────────────────────────────────────
const mockMonthlyData = [
  { month: 'Nov', amount: 38000 }, { month: 'Dec', amount: 52000 },
  { month: 'Jan', amount: 61000 }, { month: 'Feb', amount: 47000 },
  { month: 'Mar', amount: 74000 }, { month: 'Apr', amount: 68000 },
];

const mockPayments = [
  { id: 1,  studentName: 'Arjun Kumar',  parentPhone: '+91 98765 43210', amountFormatted: '₹5,000',  amount: 5000,  method: 'UPI'        as PaymentMethod, date: '2025-04-06', status: 'SUCCESS'  as PaymentStatus },
  { id: 2,  studentName: 'Radha Gowda',  parentPhone: '+91 87654 32109', amountFormatted: '₹12,000', amount: 12000, method: 'NetBanking' as PaymentMethod, date: '2025-04-05', status: 'SUCCESS'  as PaymentStatus },
  { id: 3,  studentName: 'Arun Nair',    parentPhone: '+91 65432 10987', amountFormatted: '₹8,500',  amount: 8500,  method: 'Card'       as PaymentMethod, date: '2025-04-05', status: 'PENDING'  as PaymentStatus },
  { id: 4,  studentName: 'Riya Sharma',  parentPhone: '+91 54321 09876', amountFormatted: '₹5,000',  amount: 5000,  method: 'UPI'        as PaymentMethod, date: '2025-04-04', status: 'SUCCESS'  as PaymentStatus },
  { id: 5,  studentName: 'Dev Krishnan', parentPhone: '+91 43210 98765', amountFormatted: '₹3,500',  amount: 3500,  method: 'UPI'        as PaymentMethod, date: '2025-04-03', status: 'REFUNDED' as PaymentStatus },
  { id: 6,  studentName: 'Ananya Devi',  parentPhone: '+91 88776 65544', amountFormatted: '₹5,000',  amount: 5000,  method: 'Card'       as PaymentMethod, date: '2025-04-02', status: 'SUCCESS'  as PaymentStatus },
  { id: 7,  studentName: 'Kiran Murthy', parentPhone: '+91 77665 54433', amountFormatted: '₹10,000', amount: 10000, method: 'NetBanking' as PaymentMethod, date: '2025-04-01', status: 'FAILED'   as PaymentStatus },
  { id: 8,  studentName: 'Neha Singh',   parentPhone: '+91 66554 43322', amountFormatted: '₹5,000',  amount: 5000,  method: 'UPI'        as PaymentMethod, date: '2025-03-31', status: 'SUCCESS'  as PaymentStatus },
];

const methodClass: Record<PaymentMethod, string> = {
  UPI: 'method-upi', Card: 'method-card', NetBanking: 'method-net',
};

const statusClass: Record<PaymentStatus, string> = {
  SUCCESS: 'pay-success', PENDING: 'pay-pending', REFUNDED: 'pay-refunded', FAILED: 'pay-failed',
};

const CustomTooltip = ({ active, payload, label }: ChartTooltipProps) => {
  if (active && payload?.length) {
    const value = typeof payload[0].value === 'number' ? payload[0].value : 0;
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        <p style={{ color: '#1D9E75' }}>₹{value.toLocaleString('en-IN')}</p>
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

  const { data, isLoading, isError, error } = usePayments({ method, status, dateFrom, dateTo });

  // Use API data if available, else fall back to mock
  const transactions = data?.transactions ?? mockPayments;
  const monthlyData  = data?.monthlyData  ?? mockMonthlyData;

  const summaryMetrics = [
    { label: 'Total Collected', value: data ? `₹${data.totalCollected.toLocaleString('en-IN')}` : '₹2,45,000', change: '+18%', color: '#1D9E75', bg: '#f0fdf4' },
    { label: 'This Month',      value: data ? `₹${data.thisMonth.toLocaleString('en-IN')}`      : '₹68,000',   change: '+9%',  color: '#3b82f6', bg: '#eff6ff' },
    { label: 'Pending',         value: data ? `₹${data.pending.toLocaleString('en-IN')}`        : '₹12,000',   change: '2',    color: '#f97316', bg: '#fff7ed' },
    { label: 'Refunded',        value: data ? `₹${data.refunded.toLocaleString('en-IN')}`       : '₹3,500',    change: '1',    color: '#ef4444', bg: '#fef2f2' },
  ];

  // Server-side filtering when API is available; client-side fallback for mock data.
  const filtered = data
    ? transactions
    : transactions.filter(p => {
        if (method !== 'All Methods' && p.method !== method) return false;
        if (status !== 'All Status'  && p.status !== status) return false;
        if (dateFrom && p.date < dateFrom) return false;
        if (dateTo   && p.date > dateTo)   return false;
        return true;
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

      {isError && (
        <div className="dashboard-error-banner">
          <span>⚠ {formatError(error, 'Failed to load payments')}</span>
          <span className="dashboard-error-note">Showing sample data</span>
        </div>
      )}

      {/* Metric Cards */}
      <div className="metrics-grid pay-metrics">
        {summaryMetrics.map(m => (
          <div key={m.label} className="metric-card card">
            <div className="metric-card-top">
              <div className="metric-icon" style={{ background: m.bg }}>
                <span className="pay-metric-icon" style={{ color: m.color }}>₹</span>
              </div>
              <span className="metric-change positive"><ArrowUpRight size={13} /> {m.change}</span>
            </div>
            <div className="metric-value" style={{ color: m.color }}>
              {isLoading ? '...' : m.value}
            </div>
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
            <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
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
          {['All Methods','UPI','Card','NetBanking'].map(m => <option key={m}>{m}</option>)}
        </select>
        <select id="pay-status-filter" className="form-select pay-select" value={status} onChange={e => setStatus(e.target.value)}>
          {['All Status','SUCCESS','PENDING','REFUNDED','FAILED'].map(s => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-ghost btn-sm" id="clear-pay-filters"
          onClick={() => { setMethod('All Methods'); setStatus('All Status'); setDateFrom(''); setDateTo(''); }}>
          Clear
        </button>
      </div>

      {/* Transaction Table */}
      <div className="card table-card">
        <div className="table-card-header">
          <h2 className="chart-title">Transactions ({filtered.length})</h2>
        </div>
        {isLoading ? (
          <div className="leads-empty" role="status" aria-live="polite">
            <div className="leads-empty-icon" aria-hidden="true">⏳</div>
            <h3 className="leads-empty-title">Loading transactions...</h3>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Student Name</th><th>Parent Phone</th><th>Amount</th>
                  <th>Payment Method</th><th>Date</th><th>Status</th><th>Receipt</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="lead-name-cell">
                        <div className="lead-avatar">{p.studentName.charAt(0)}</div>
                        <span>{p.studentName}</span>
                      </div>
                    </td>
                    <td className="text-secondary">{p.parentPhone}</td>
                    <td><strong>{p.amountFormatted}</strong></td>
                    <td><span className={`method-badge ${methodClass[p.method]}`}>{p.method}</span></td>
                    <td className="text-secondary">{formatDateLong(p.date)}</td>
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
        )}
      </div>
    </div>
  );
}
