import { LogOut, ShieldCheck, Smartphone, Lock } from 'lucide-react';
import { OrbixaLogo } from '../components/Shell';

export default function MemberPortalPage({ user, workspace, onSignOut }) {
  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col">
      <header className="top-bar">
        <div className="flex items-center gap-2.5">
          <OrbixaLogo size={28} />
          <span className="disp text-[14px] text-slate-900">ORBIXA</span>
          <span className="mono text-[10px] text-slate-400">/</span>
          <span className="mono text-[10.5px] font-bold text-slate-700">
            {workspace.slug.toUpperCase()} MEMBER SESSION
          </span>
        </div>
        <button type="button" onClick={onSignOut} className="btn-lt !h-8 !text-[11.5px]">
          <LogOut size={13} /> Sign Out
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-2xl space-y-4">
          {/* Dark Identity Card */}
          <section className="bento-dark p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mono text-[15px] font-bold text-white border border-white/20 shrink-0"
                style={{ background: user.tone || '#4F46E5' }}
              >
                {user.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="disp text-[20px] text-white">{user.name}</h1>
                  <span
                    className="pill-badge"
                    style={{
                      background: 'rgba(16,185,129,0.18)',
                      borderColor: 'rgba(16,185,129,0.42)',
                      color: '#34D399',
                    }}
                  >
                    {user.role}
                  </span>
                </div>
                <div className="mono text-[11px] text-indigo-300 mt-0.5">
                  {user.email} · {user.dept || 'No team yet'} · {workspace.url}
                </div>
              </div>
            </div>
            <span className="pill-badge" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.16)', color: '#E2E8F0' }}>
              <ShieldCheck size={11} className="text-emerald-400" /> PROVISIONED
            </span>
          </section>

          {/* Two Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="bento p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center">
                <Smartphone size={18} />
              </div>
              <h2 className="disp text-[16px] text-slate-900">Messaging Lives on Mobile</h2>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                DMs, group channels, voice notes, and E2EE key storage run in the <strong>Orbixa Mobile App (iOS &amp; Android)</strong> using hardware-backed keystores and SQLCipher.
              </p>
              <div className="pt-2 border-t border-slate-100 mono text-[10px] text-slate-500 flex justify-between">
                <span>LINKED DEVICES</span>
                <strong className="text-slate-900">{user.devices} / 5 SLOTS</strong>
              </div>
            </section>

            <section className="bento p-5 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
                <Lock size={18} />
              </div>
              <h2 className="disp text-[16px] text-slate-900">Admin Console Restricted</h2>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                This web portal is reserved for <strong>Business Owner</strong> and <strong>Workspace Admin</strong> metadata governance. Employees and Dept. Managers cannot modify tenant settings or create accounts here.
              </p>
              <div className="pt-2 border-t border-slate-100 mono text-[10px] text-emerald-700 font-semibold">
                BLIND SERVER · 0 KEYS EXPOSED
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
