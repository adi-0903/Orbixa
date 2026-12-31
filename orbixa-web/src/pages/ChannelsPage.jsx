import { useState } from 'react';
import { Archive, Megaphone, Plus, RefreshCw, X } from 'lucide-react';

const TYPE_BADGE = {
  ANNOUNCEMENT: { cls: 'pill-em', label: 'Announcement' },
  PRIVATE: { cls: 'pill-ind', label: 'Private' },
  TEAM: { cls: 'pill-cy', label: 'Team' },
};

export default function ChannelsPage({
  channels,
  announcements,
  departments,
  onPostAnnouncement,
  onCreateChannel,
  onArchiveChannel,
  onRefreshKey,
  onToast,
}) {
  const [filter, setFilter] = useState('ALL');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState('Everyone');
  const [showNew, setShowNew] = useState(false);
  const [chName, setChName] = useState('');
  const [chType, setChType] = useState('TEAM');
  const [chDept, setChDept] = useState(departments[0]?.name || 'Everyone');

  const filtered = channels.filter((c) => {
    if (filter === 'ALL') return c.active;
    if (filter === 'ARCHIVED') return !c.active;
    return c.active && c.type === filter;
  });

  const handlePost = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      onToast('Write a short headline for your announcement.');
      return;
    }
    onPostAnnouncement({ title: title.trim(), body: body.trim(), audience });
    setTitle('');
    setBody('');
  };

  const handleAddChannel = (e) => {
    e.preventDefault();
    const cleaned = chName.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/^-+|-+$/g, '');
    if (!cleaned) return;
    onCreateChannel({ name: `#${cleaned}`, type: chType, dept: chDept });
    setChName('');
    setShowNew(false);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="disp text-[23px] text-slate-900" style={{ fontWeight: 800 }}>
            Channels &amp; Updates
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Send company-wide announcements and manage major rooms (messages stay private).
          </p>
        </div>
        <button type="button" onClick={() => setShowNew(true)} className="btn-ind !h-9">
          <Plus size={14} /> New Channel
        </button>
      </div>

      {/* Top Row: Post Announcement Composer + Recent Updates */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <form onSubmit={handlePost} className="bento xl:col-span-7 p-5 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Megaphone size={17} />
            </div>
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Post Company Announcement
              </h3>
              <p className="text-[12px] text-slate-500">Read-only notice delivered to selected members.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">Headline</label>
              <input
                className="field-inp"
                placeholder="e.g. Office closed this Friday"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">Audience</label>
              <select className="field-inp" value={audience} onChange={(e) => setAudience(e.target.value)}>
                <option>Everyone</option>
                {departments.map((d) => <option key={d.id}>{d.name}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11.5px] font-semibold text-slate-700 block mb-1">Message</label>
            <textarea
              rows={3}
              className="field-inp !h-auto py-2.5 resize-none"
              placeholder="Write a clear, short update for your team…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-ind !h-10 !px-5">
              <Megaphone size={14} /> Post Announcement
            </button>
          </div>
        </form>

        <section className="bento xl:col-span-5 p-5 space-y-3">
          <h3 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
            Recent Announcements
          </h3>
          <div className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[13px] font-bold text-slate-900">{a.title}</div>
                  <span className="pill-badge pill-em shrink-0">{a.audience}</span>
                </div>
                {a.body && <p className="text-[12px] text-slate-600 leading-relaxed">{a.body}</p>}
                <div className="text-[11px] text-slate-400 pt-1">
                  Posted by {a.author} · {a.time}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Major Channels List */}
      <section className="bento overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
            Major Channels
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              ['ALL', 'Active'],
              ['ANNOUNCEMENT', 'Announcements'],
              ['PRIVATE', 'Private'],
              ['TEAM', 'Team'],
              ['ARCHIVED', 'Archived'],
            ].map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold border transition-all ${
                  filter === k
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((ch) => {
            const badge = TYPE_BADGE[ch.type] || TYPE_BADGE.TEAM;
            return (
              <div
                key={ch.id}
                className={`px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 row-hover ${ch.active ? '' : 'opacity-60'}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[14px] text-slate-900">{ch.name}</span>
                    <span className={`pill-badge ${badge.cls}`}>{badge.label}</span>
                  </div>
                  <div className="text-[12px] text-slate-500 mt-0.5">
                    {ch.dept} · {ch.members} members · Updated {ch.updated}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {ch.active && (
                    <button
                      type="button"
                      onClick={() => onRefreshKey(ch.id)}
                      className="btn-lt !h-8 !text-[11.5px]"
                      title="Refresh encryption key for extra security"
                    >
                      <RefreshCw size={12} /> Refresh Key
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onArchiveChannel(ch.id)}
                    className="btn-lt !h-8 !text-[11.5px] text-rose-700 hover:!bg-rose-50 hover:!border-rose-200"
                  >
                    <Archive size={12} /> {ch.active ? 'Archive' : 'Restore'}
                  </button>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-10 text-center text-[13px] text-slate-500">
              No channels in this view.
            </div>
          )}
        </div>
      </section>

      {/* New Channel Modal */}
      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs" onClick={() => setShowNew(false)} />
          <form onSubmit={handleAddChannel} className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="disp text-[18px] text-slate-900" style={{ fontWeight: 700 }}>
                Create Channel
              </h3>
              <button type="button" onClick={() => setShowNew(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X size={18} />
              </button>
            </div>
            <div>
              <label className="text-[12px] font-semibold text-slate-700 block mb-1">Channel Name</label>
              <input className="field-inp" placeholder="e.g. product-launches" value={chName} onChange={(e) => setChName(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Type</label>
                <select className="field-inp" value={chType} onChange={(e) => setChType(e.target.value)}>
                  <option value="TEAM">Team Channel</option>
                  <option value="PRIVATE">Private Channel</option>
                  <option value="ANNOUNCEMENT">Announcement</option>
                </select>
              </div>
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Team</label>
                <select className="field-inp" value={chDept} onChange={(e) => setChDept(e.target.value)}>
                  <option>Everyone</option>
                  {departments.map((d) => <option key={d.id}>{d.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <button type="button" onClick={() => setShowNew(false)} className="btn-lt flex-1 !h-10">Cancel</button>
              <button type="submit" className="btn-ind flex-1 !h-10">Create Channel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
