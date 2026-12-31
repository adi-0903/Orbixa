import { useMemo, useState } from 'react';
import { CheckCircle2, Download, EyeOff, Search, ShieldCheck, X } from 'lucide-react';
import { EventVolumeHistogram } from '../components/Charts';

const CAT_PILL = {
  Security: 'pill-ind',
  People: 'pill-cy',
  Settings: 'pill-am',
  Announcements: 'pill-em',
};

export default function ActivityPage({ auditLogs, onVerifyIntegrity, onToast }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ALL');
  const [selectedLog, setSelectedLog] = useState(null);
  const [checking, setChecking] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return auditLogs.filter((row) => {
      if (category !== 'ALL' && row.category !== category) return false;
      if (!q) return true;
      return (
        row.action.toLowerCase().includes(q) ||
        row.actor.toLowerCase().includes(q) ||
        row.target.toLowerCase().includes(q)
      );
    });
  }, [auditLogs, query, category]);

  const handleCheck = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      onVerifyIntegrity();
    }, 550);
  };

  const handleExport = () => {
    const header = 'id,time,category,action,actor,target\n';
    const body = filtered
      .map((r) => `${r.id},"${r.timeLabel}",${r.category},"${r.action}","${r.actor}","${r.target}"`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orbixa-activity-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onToast(`Downloaded ${filtered.length} activity rows as CSV.`);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="disp text-[23px] text-slate-900" style={{ fontWeight: 800 }}>
            Activity Log
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Track critical changes and security events without ever reading private messages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleCheck} disabled={checking} className="btn-lt !h-9">
            <ShieldCheck size={14} /> {checking ? 'Checking…' : 'Check Integrity'}
          </button>
          <button type="button" onClick={handleExport} className="btn-ind !h-9">
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* 3 Calm Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <section className="bento-dark p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
            <CheckCircle2 size={19} />
          </div>
          <div>
            <div className="text-[13px] font-bold text-white">All records intact</div>
            <div className="text-[11.5px] text-slate-300">{auditLogs.length} events shown · tamper-proof</div>
          </div>
        </section>

        <section className="bento p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <EyeOff size={19} />
          </div>
          <div>
            <div className="text-[13px] font-bold text-slate-900">Private chats hidden</div>
            <div className="text-[11.5px] text-slate-500">0 message contents stored or visible</div>
          </div>
        </section>

        <section className="bento p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <ShieldCheck size={19} />
          </div>
          <div>
            <div className="text-[13px] font-bold text-slate-900">Protected archive</div>
            <div className="text-[11.5px] text-slate-500">Logs cannot be edited or erased</div>
          </div>
        </section>
      </div>

      {/* Weekly Chart */}
      <section className="bento p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
            Last 7 Days Activity
          </h3>
          <div className="flex items-center gap-3 text-[11px] text-slate-600">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-sky-600 inline-block" /> Sign-ins</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-indigo-600 inline-block" /> Security</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-teal-600 inline-block" /> People</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-rose-600 inline-block" /> Removals</span>
          </div>
        </div>
        <EventVolumeHistogram />
      </section>

      {/* Searchable Plain-English Activity Table */}
      <section className="bento overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              className="field-inp !h-9 !pl-9 !text-[12.5px]"
              placeholder="Search actions, people, or teams…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['ALL', 'People', 'Security', 'Settings', 'Announcements'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold border transition-all ${
                  category === c
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {c === 'ALL' ? 'All' : c}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedLog(row)}
              className="w-full px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left row-hover"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-slate-900">{row.action}</div>
                <div className="text-[11.5px] text-slate-500 mt-0.5">
                  By <strong className="text-slate-700 font-medium">{row.actor}</strong> · {row.timeLabel}
                </div>
              </div>
              <span className={`pill-badge ${CAT_PILL[row.category] || 'pill-sl'} shrink-0`}>
                {row.category}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="py-10 text-center text-[13px] text-slate-500">
              No activity matches your filter.
            </div>
          )}
        </div>
      </section>

      {/* Slide-Over Details (keeps technical metadata neatly tucked away) */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/35 backdrop-blur-xs" onClick={() => setSelectedLog(null)} />
          <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="disp text-[17px] text-slate-900" style={{ fontWeight: 700 }}>
                Event Details
              </h3>
              <button type="button" onClick={() => setSelectedLog(null)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto flex-1">
              <div className="space-y-1">
                <span className={`pill-badge ${CAT_PILL[selectedLog.category] || 'pill-sl'}`}>
                  {selectedLog.category}
                </span>
                <div className="text-[15px] font-bold text-slate-900 pt-1">{selectedLog.action}</div>
                <div className="text-[12px] text-slate-500">{selectedLog.timeLabel}</div>
              </div>

              <div className="space-y-2 text-[12.5px] p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Performed by</span>
                  <span className="font-semibold text-slate-900">{selectedLog.actor}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Account</span>
                  <span className="text-slate-700 truncate">{selectedLog.actorEmail}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Target</span>
                  <span className="font-semibold text-slate-900">{selectedLog.target}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Private chats read</span>
                  <span className="font-semibold text-emerald-700">0</span>
                </div>
              </div>

              <details className="text-[11.5px]">
                <summary className="cursor-pointer font-semibold text-slate-500 hover:text-slate-800">
                  Show technical record
                </summary>
                <pre className="mt-2 p-3 rounded-xl bg-[#0E121B] text-slate-200 mono text-[10.5px] overflow-x-auto leading-relaxed">
                  {JSON.stringify({ id: selectedLog.id, utc: selectedLog.ts, metadata: selectedLog.meta }, null, 2)}
                </pre>
              </details>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
