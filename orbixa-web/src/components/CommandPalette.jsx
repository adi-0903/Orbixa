import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/mockData';

export default function CommandPalette({ open, onClose, onNavigate, employees, channels, currentUser }) {
  const [query, setQuery] = useState('');
  const isOwner = currentUser?.role === 'OWNER';

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const screens = NAV_ITEMS
      .filter((n) => (isOwner || !n.ownerOnly) && (!q || n.label.toLowerCase().includes(q)))
      .map((n) => ({ type: 'PAGE', label: n.label, sub: n.ownerOnly ? 'Owner only' : 'Workspace', target: n.id }));

    const emps = employees
      .filter((e) => isOwner || (e.role !== 'OWNER' && (e.role !== 'ADMIN' || e.id === currentUser?.id)))
      .filter((e) => !q || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q))
      .slice(0, q ? 5 : 3)
      .map((e) => ({ type: 'PERSON', label: e.name, sub: `${e.dept || 'No team yet'} · ${e.role}`, target: 'people' }));

    const chs = channels
      .filter((c) => !q || c.name.toLowerCase().includes(q))
      .slice(0, q ? 4 : 2)
      .map((c) => ({ type: 'CHANNEL', label: c.name, sub: `${c.dept} · ${c.members} members`, target: 'channels' }));

    return [...screens, ...emps, ...chs];
  }, [query, employees, channels, isOwner, currentUser]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
      <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200">
          <Search size={16} className="text-indigo-600 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, person, or channel…"
            className="flex-1 text-sm bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded"
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
          {results.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No match for “{query}”. Private chat messages are encrypted and never searchable.
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={`${r.type}-${r.label}-${i}`}
                type="button"
                onClick={() => {
                  onNavigate(r.target);
                  onClose();
                  setQuery('');
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-indigo-50/70 text-left transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`pill-badge ${
                      r.type === 'PAGE' ? 'pill-ind' : r.type === 'PERSON' ? 'pill-em' : 'pill-cy'
                    }`}
                  >
                    {r.type}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">{r.label}</div>
                    <div className="text-[10.5px] text-slate-500 truncate">{r.sub}</div>
                  </div>
                </div>
                <ArrowRight size={13} className="text-slate-400 shrink-0" />
              </button>
            ))
          )}
        </div>
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Private messages are never searchable here</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
