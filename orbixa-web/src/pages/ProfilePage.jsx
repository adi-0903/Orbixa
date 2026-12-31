import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  KeyRound,
  Laptop,
  Lock,
  RefreshCw,
  ShieldCheck,
  User,
} from 'lucide-react';

function makePreviewCodes() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = (n) => {
    const arr = new Uint32Array(n);
    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < n; i++) arr[i] = Math.floor(Math.random() * chars.length);
    }
    return Array.from(arr, (v) => chars[v % chars.length]).join('');
  };
  return Array.from({ length: 8 }, () => `${rand(4)}-${rand(4)}`);
}

export default function ProfilePage({
  currentUser,
  workspace,
  onUpdateProfile,
  onToggleOwnMfa,
  onToast,
}) {
  const isOwner = currentUser?.role === 'OWNER';
  const [name, setName] = useState(currentUser?.name || '');
  const [jobTitle, setJobTitle] = useState(currentUser?.jobTitle || '');
  const [phone, setPhone] = useState(currentUser?.phone || (isOwner ? workspace.ownerPhone : '') || '');

  // Password form
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');

  // Active browser sessions
  const [sessions, setSessions] = useState([
    {
      id: 'sess-current',
      device: 'This browser · Desktop',
      location: currentUser?.city || 'Current location',
      lastActive: 'Active now',
      current: true,
    },
    {
      id: 'sess-prev',
      device: 'Chrome on Windows Laptop',
      location: 'Zurich, CH',
      lastActive: 'Yesterday, 18:42',
      current: false,
    },
  ]);

  // Owner recovery codes (local preview only)
  const [codes, setCodes] = useState(() => (isOwner ? makePreviewCodes() : []));
  const [showCodes, setShowCodes] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      onToast('Enter your full name.');
      return;
    }
    onUpdateProfile({
      name: cleanName,
      jobTitle: jobTitle.trim(),
      phone: phone.trim(),
    });
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPwError('');
    if (currentPw.trim().length < 4) return setPwError('Enter your current password.');
    if (newPw.length < 10) return setPwError('New password must be at least 10 characters.');
    if (newPw !== confirmPw) return setPwError('New passwords do not match.');
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    onToast('Password updated (preview only — backend auth not connected yet).');
  };

  const handleRevokeSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    onToast('Signed out that browser session.');
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="disp text-[24px] text-slate-900" style={{ fontWeight: 800 }}>
            My Profile &amp; Security
          </h2>
          <span className={`pill-badge ${isOwner ? 'pill-ind' : 'pill-cy'}`}>
            {isOwner ? 'Business Owner' : 'Workspace Admin'}
          </span>
        </div>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Manage your personal details, password, two-factor login, and active browser sessions.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Personal Details */}
        <form onSubmit={handleSaveProfile} className="bento xl:col-span-6 p-6 space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-[15px] font-bold shrink-0"
              style={{
                background: isOwner
                  ? 'linear-gradient(135deg, #4F46E5, #7C3AED)'
                  : 'linear-gradient(135deg, #0284C7, #4F46E5)',
              }}
            >
              {currentUser?.initials || 'ME'}
            </div>
            <div className="min-w-0">
              <div className="text-[15px] font-bold text-slate-900 truncate">{currentUser?.name}</div>
              <div className="text-[12px] text-slate-500 truncate">{currentUser?.email}</div>
            </div>
          </div>

          <div>
            <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">Full Name</label>
            <div className="relative">
              <User size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input className="field-inp !pl-9" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">Job Title</label>
              <input className="field-inp" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
            </div>
            <div>
              <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">Phone Number</label>
              <input
                type="tel"
                className="field-inp mono"
                placeholder="+1 555 010 2000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button type="submit" className="btn-ind !h-9 !px-5">
              Save Profile
            </button>
          </div>
        </form>

        {/* Change Password + MFA */}
        <div className="xl:col-span-6 space-y-5">
          <form onSubmit={handleChangePassword} className="bento p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Lock size={16} />
              </div>
              <div>
                <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                  Change Password
                </h3>
                <p className="text-[12px] text-slate-500">Use at least 10 characters with a mix of symbols.</p>
              </div>
            </div>

            <div>
              <label className="text-[12px] font-semibold text-slate-700 block mb-1">Current Password</label>
              <input
                type="password"
                className="field-inp"
                placeholder="Enter current password"
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">New Password</label>
                <input
                  type="password"
                  className="field-inp"
                  placeholder="Min 10 characters"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Confirm New Password</label>
                <input
                  type="password"
                  className="field-inp"
                  placeholder="Repeat password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                />
              </div>
            </div>
            {pwError && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[12px] text-rose-800 font-medium">
                {pwError}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-400">Preview mode — no backend password change yet</span>
              <button type="submit" className="btn-lt !h-9 !px-4">
                Update Password
              </button>
            </div>
          </form>

          {/* Two-Factor Authentication */}
          <section className="bento p-5 flex items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck size={17} />
              </div>
              <div>
                <div className="text-[14px] font-bold text-slate-900">Two-Factor Login (MFA)</div>
                <div className="text-[12px] text-slate-500 mt-0.5">
                  {isOwner
                    ? 'Required on Business Owner accounts for workspace safety.'
                    : 'Extra verification code required when signing in.'}
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(currentUser?.mfa)}
              aria-label="Toggle two-factor login"
              disabled={isOwner}
              onClick={onToggleOwnMfa}
              className={`hw-sw shrink-0 ${currentUser?.mfa ? 'on' : ''} ${isOwner ? 'opacity-70 cursor-not-allowed' : ''}`}
            />
          </section>
        </div>
      </div>

      {/* Active Browser Sessions */}
      <section className="bento overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
              Active Browser Sessions
            </h3>
            <p className="text-[12px] text-slate-500">Sign out any laptop you no longer recognize.</p>
          </div>
          <span className="pill-badge pill-em">{sessions.length} active</span>
        </div>
        <div className="divide-y divide-slate-100">
          {sessions.map((s) => (
            <div key={s.id} className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <Laptop size={16} />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-slate-900 flex items-center gap-2">
                    {s.device}
                    {s.current && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-[11.5px] text-slate-500">
                    {s.location} · {s.lastActive}
                  </div>
                </div>
              </div>
              {!s.current && (
                <button
                  type="button"
                  onClick={() => handleRevokeSession(s.id)}
                  className="btn-lt !h-8 !text-[12px] text-rose-700 hover:!bg-rose-50 hover:!border-rose-200"
                >
                  Sign Out
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Owner Recovery Codes (Preview) */}
      {isOwner && (
        <section className="bento p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <KeyRound size={17} />
              </div>
              <div>
                <h3 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
                  Owner Recovery Codes
                </h3>
                <p className="text-[12px] text-slate-500">
                  Save these offline in case you ever lose your authenticator phone.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCodes((v) => !v)}
                className="btn-lt !h-8 !text-[12px]"
              >
                {showCodes ? 'Hide Codes' : 'View Codes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCodes(makePreviewCodes());
                  setShowCodes(true);
                  onToast('Generated 8 new preview recovery codes.');
                }}
                className="btn-lt !h-8 !text-[12px]"
              >
                <RefreshCw size={12} /> Regenerate
              </button>
            </div>
          </div>

          {showCodes && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-4 rounded-xl bg-[#0E121B] text-emerald-300 mono text-[12.5px]">
                {codes.map((c) => (
                  <div key={c} className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
                <span>Preview codes generated locally — not yet linked to a backend vault.</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(codes.join('\n')).catch(() => {});
                    onToast('Copied 8 recovery codes.');
                  }}
                  className="text-indigo-700 font-semibold inline-flex items-center gap-1 hover:underline"
                >
                  <Copy size={12} /> Copy All
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
