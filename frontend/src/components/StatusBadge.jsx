import React from 'react';

const STYLES = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  confirmed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  approved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  occupied: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  'in progress': 'bg-blue-50 text-blue-700 ring-blue-600/20',
  'in transit': 'bg-blue-50 text-blue-700 ring-blue-600/20',
  admitted: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  scheduled: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  'expiring soon': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  overdue: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  critical: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  cancelled: 'bg-slate-100 text-slate-600 ring-slate-500/20',
};

export default function StatusBadge({ value }) {
  const key = String(value || '').toLowerCase();
  const cls = STYLES[key] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${cls}`}>
      {value}
    </span>
  );
}
