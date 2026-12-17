import React, { useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Database,
  Plus,
  Search,
  Trash2,
  TrendingUp,
  CheckCircle2,
  RefreshCw,
  Server,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { APP_META, KPI_CARDS, MODULES, REVENUE_SERIES } from './data/domainConfig';
import { api } from './api/client';
import StatusBadge from './components/StatusBadge';
import CreateModal from './components/CreateModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [recordsByModule, setRecordsByModule] = useState(() => {
    const init = {};
    MODULES.forEach((m) => {
      init[m.key] = m.seed;
    });
    return init;
  });
  const [apiOnline, setApiOnline] = useState(false);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const loadAllFromApi = async () => {
    try {
      await api.getDashboard();
      const entries = await Promise.all(
        MODULES.map(async (m) => [m.key, await api.listRecords(m.key)])
      );
      const next = {};
      entries.forEach(([k, rows]) => {
        next[k] = rows;
      });
      setRecordsByModule(next);
      setApiOnline(true);
    } catch {
      setApiOnline(false);
    }
  };

  useEffect(() => {
    loadAllFromApi();
  }, []);

  const currentModule = useMemo(
    () => MODULES.find((m) => m.key === activeTab) || null,
    [activeTab]
  );

  const filteredRows = useMemo(() => {
    if (!currentModule) return [];
    const rows = recordsByModule[currentModule.key] || [];
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter((row) =>
      Object.values(row).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [currentModule, recordsByModule, search]);

  const handleCreate = async (payload) => {
    if (!currentModule) return;
    if (apiOnline) {
      const created = await api.createRecord(currentModule.key, payload);
      setRecordsByModule((prev) => ({
        ...prev,
        [currentModule.key]: [created, ...(prev[currentModule.key] || [])],
      }));
    } else {
      const localRec = { id: Date.now(), ...payload };
      setRecordsByModule((prev) => ({
        ...prev,
        [currentModule.key]: [localRec, ...(prev[currentModule.key] || [])],
      }));
    }
  };

  const handleDelete = async (id) => {
    if (!currentModule) return;
    if (apiOnline) {
      await api.deleteRecord(currentModule.key, id);
    }
    setRecordsByModule((prev) => ({
      ...prev,
      [currentModule.key]: (prev[currentModule.key] || []).filter((r) => r.id !== id),
    }));
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-slate-950 text-slate-200 lg:flex">
        <div className="border-b border-slate-800 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl font-bold text-white shadow-sm"
              style={{ backgroundColor: APP_META.accentHex }}
            >
              {APP_META.brand.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white">{APP_META.brand}</h1>
              <p className="text-[11px] text-slate-400">Enterprise ERP & CRM</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setSearch('');
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              activeTab === 'dashboard'
                ? 'bg-white/10 text-white'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            Executive Dashboard
          </button>

          <div className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Core Modules
          </div>
          {MODULES.map((m) => (
            <button
              key={m.key}
              onClick={() => {
                setActiveTab(m.key);
                setSearch('');
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                activeTab === m.key
                  ? 'bg-white/10 text-white'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Database className="h-4 w-4" />
                {m.label}
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                {(recordsByModule[m.key] || []).length}
              </span>
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-4 text-xs text-slate-400">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Server className="h-3.5 w-3.5" />
              Backend API
            </span>
            <span className={apiOnline ? 'text-emerald-400 font-medium' : 'text-amber-400 font-medium'}>
              {apiOnline ? 'Connected' : 'Demo Mode'}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">{APP_META.stack}</p>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {activeTab === 'dashboard' ? APP_META.title : currentModule?.label}
            </h2>
            <p className="text-xs text-slate-500">{APP_META.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadAllFromApi}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync
            </button>
            {currentModule && (
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95"
                style={{ backgroundColor: APP_META.accentHex }}
              >
                <Plus className="h-4 w-4" />
                Add {currentModule.singular}
              </button>
            )}
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'dashboard' ? (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {KPI_CARDS.map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900">{kpi.value}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                        <TrendingUp className="h-3 w-3" />
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart + Module Quick Summary */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Monthly Performance & Volume</h3>
                      <p className="text-xs text-slate-500">6-month operational trend across modules</p>
                    </div>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={REVENUE_SERIES}>
                        <defs>
                          <linearGradient id="accentFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={APP_META.accentHex} stopOpacity={0.28} />
                            <stop offset="95%" stopColor={APP_META.accentHex} stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                        <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke={APP_META.accentHex}
                          strokeWidth={2.5}
                          fillOpacity={1}
                          fill="url(#accentFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-900">Active Modules</h3>
                  <p className="mb-4 text-xs text-slate-500">Click any module to manage records</p>
                  <div className="space-y-2.5">
                    {MODULES.map((m) => (
                      <button
                        key={m.key}
                        onClick={() => setActiveTab(m.key)}
                        className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-3 text-left transition hover:border-slate-300 hover:bg-white"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{m.label}</p>
                          <p className="text-xs text-slate-500">{(recordsByModule[m.key] || []).length} active records</p>
                        </div>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search ${currentModule.label.toLowerCase()}...`}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
                  />
                </div>
                <span className="text-xs text-slate-500">
                  Showing {filteredRows.length} of {(recordsByModule[currentModule.key] || []).length} records
                </span>
              </div>

              {/* Data Table */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        {currentModule.fields.map((f) => (
                          <th
                            key={f.name}
                            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
                          >
                            {f.label}
                          </th>
                        ))}
                        <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRows.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/70">
                          {currentModule.fields.map((f) => (
                            <td key={f.name} className="whitespace-nowrap px-4 py-3 text-slate-700">
                              {f.name === 'status' ? (
                                <StatusBadge value={row[f.name]} />
                              ) : (
                                <span className={f.primary ? 'font-semibold text-slate-900' : ''}>
                                  {row[f.name]}
                                </span>
                              )}
                            </td>
                          ))}
                          <td className="whitespace-nowrap px-4 py-3 text-right">
                            <button
                              onClick={() => handleDelete(row.id)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                              title="Delete record"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredRows.length === 0 && (
                        <tr>
                          <td colSpan={currentModule.fields.length + 1} className="px-4 py-8 text-center text-sm text-slate-400">
                            No matching records found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {modalOpen && currentModule && (
        <CreateModal
          module={currentModule}
          onClose={() => setModalOpen(false)}
          onSubmit={handleCreate}
        />
      )}
    </div>
  );
}
