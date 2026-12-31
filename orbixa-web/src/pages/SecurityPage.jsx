import { useState } from 'react';
import { CheckCircle2, KeyRound, ShieldAlert, Smartphone } from 'lucide-react';
import { RetentionStorageCurve } from '../components/Charts';

export default function SecurityPage({
  workspace,
  policies,
  endpoints,
  onUpdatePolicies,
  onDisconnectEndpoint,
  onToast,
}) {
  const [testingSso, setTestingSso] = useState(null);
  const flaggedCount = endpoints.filter((e) => !e.disconnected).length;

  const toggle = (key, label) => {
    const next = !policies[key];
    onUpdatePolicies({ [key]: next }, `${next ? 'Enabled' : 'Disabled'} ${label}`);
  };

  const setRetention = (days) => {
    onUpdatePolicies({ retentionDays: days }, `Changed message retention to ${days} days`);
  };

  const testProvider = (provider) => {
    setTestingSso(provider);
    setTimeout(() => {
      setTestingSso(null);
      onToast(`${provider} sign-in connection is healthy.`);
    }, 500);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="disp text-[23px] text-slate-900" style={{ fontWeight: 800 }}>
          Security &amp; Rules
        </h2>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Control how people sign in, how long messages are kept, file limits, and phone safety.
        </p>
      </div>

      {/* 1. Sign-In & SSO */}
      <section className="bento p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <KeyRound size={17} />
            </div>
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Sign-In &amp; SSO
              </h3>
              <p className="text-[12px] text-slate-500">
                Locked to verified accounts from <strong className="text-slate-700">{workspace.domain}</strong>.
              </p>
            </div>
          </div>
          <span className="pill-badge pill-em">
            <CheckCircle2 size={11} /> Domain locked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { id: 'Google Workspace', key: 'googleSso', desc: 'Let employees sign in with their company Google account.' },
            { id: 'Microsoft Entra ID', key: 'microsoftSso', desc: 'Let employees sign in with Microsoft 365 work accounts.' },
          ].map((p) => (
            <div key={p.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[13.5px] font-bold text-slate-900">{p.id}</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">{p.desc}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={policies[p.key]}
                  aria-label={`Toggle ${p.id}`}
                  onClick={() => toggle(p.key, `${p.id} sign-in`)}
                  className={`hw-sw ${policies[p.key] ? 'on' : ''}`}
                />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                <span className="text-[11px] font-semibold text-emerald-700">
                  {policies[p.key] ? 'Active' : 'Turned off'}
                </span>
                <button
                  type="button"
                  disabled={!policies[p.key] || testingSso === p.id}
                  onClick={() => testProvider(p.id)}
                  className="btn-lt !h-7 !px-2.5 !text-[11px]"
                >
                  {testingSso === p.id ? 'Testing…' : 'Test Sign-In'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div>
              <div className="text-[13px] font-semibold text-slate-900">Require SSO only (disable passwords)</div>
              <div className="text-[11.5px] text-slate-500">Everyone must sign in with Google or Microsoft.</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={policies.ssoOnly}
              aria-label="Require SSO only"
              onClick={() => toggle('ssoOnly', 'SSO-only sign-in')}
              className={`hw-sw ${policies.ssoOnly ? 'on' : ''}`}
            />
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div>
              <div className="text-[13px] font-semibold text-slate-900">Require two-factor login (MFA)</div>
              <div className="text-[11.5px] text-slate-500">Protects every account with a second security check.</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={policies.pkceS256}
              aria-label="Require MFA"
              onClick={() => toggle('pkceS256', 'two-factor login')}
              className={`hw-sw ${policies.pkceS256 ? 'on' : ''}`}
            />
          </div>
        </div>
      </section>

      {/* 2. Message Retention + 3. File Limits */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <section className="bento xl:col-span-7 p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Message Retention
              </h3>
              <p className="text-[12px] text-slate-500 mt-0.5">
                Older messages and files are deleted automatically after this period.
              </p>
            </div>
            <span className="pill-badge pill-ind">{policies.retentionDays} days</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { d: 30, lbl: '30 days' },
              { d: 90, lbl: '90 days' },
              { d: 180, lbl: '180 days' },
              { d: 365, lbl: '1 year' },
            ].map((opt) => {
              const sel = policies.retentionDays === opt.d;
              return (
                <button
                  key={opt.d}
                  type="button"
                  onClick={() => setRetention(opt.d)}
                  className={`py-2.5 rounded-xl border text-[12px] font-semibold transition-all ${
                    sel
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  {opt.lbl}
                </button>
              );
            })}
          </div>

          <RetentionStorageCurve activeDays={policies.retentionDays} />
        </section>

        <section className="bento xl:col-span-5 p-5 flex flex-col justify-between gap-5">
          <div>
            <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
              File &amp; Media Limits
            </h3>
            <p className="text-[12px] text-slate-500 mt-0.5">
              Maximum size allowed per uploaded attachment.
            </p>
          </div>

          <div className="space-y-5 my-auto">
            <div>
              <div className="flex justify-between text-[13px] mb-1.5">
                <span className="font-semibold text-slate-800">Documents &amp; Files</span>
                <span className="font-bold text-indigo-700">{policies.fileMaxMb} MB</span>
              </div>
              <input
                type="range"
                min={10}
                max={200}
                step={5}
                value={policies.fileMaxMb}
                onChange={(e) => onUpdatePolicies({ fileMaxMb: Number(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] text-slate-400 mt-1">
                <span>10 MB</span><span>50 MB recommended</span><span>200 MB</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[13px] mb-1.5">
                <span className="font-semibold text-slate-800">Voice Notes &amp; Audio</span>
                <span className="font-bold text-teal-700">{policies.voiceMaxMb} MB</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={policies.voiceMaxMb}
                onChange={(e) => onUpdatePolicies({ voiceMaxMb: Number(e.target.value) })}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] text-slate-400 mt-1">
                <span>5 MB</span><span>25 MB recommended</span><span>100 MB</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11.5px] text-slate-600">
            Files are encrypted on each person&apos;s phone before uploading.
          </div>
        </section>
      </div>

      {/* 4. Phone Safety + Devices Needing Attention */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <section className="bento xl:col-span-6 p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
              <Smartphone size={17} />
            </div>
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Phone &amp; App Protection
              </h3>
              <p className="text-[12px] text-slate-500">Applies to all iOS and Android apps.</p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {[
              ['screenshotShield', 'Block screenshots', 'Prevents screen captures and hides app preview when switching apps.'],
              ['forceBiometric', 'Require Face ID / Fingerprint', 'Unlocks the mobile app only after biometric check.'],
              ['stripExif', 'Remove photo location data', 'Strips GPS and camera details before sending photos.'],
            ].map(([key, title, desc]) => (
              <div key={key} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[13px] font-semibold text-slate-900">{title}</div>
                  <div className="text-[11.5px] text-slate-500 mt-0.5">{desc}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={policies[key]}
                  aria-label={title}
                  onClick={() => toggle(key, title.toLowerCase())}
                  className={`hw-sw ${policies[key] ? 'on' : ''}`}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="bento xl:col-span-6 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-2">
            <div>
              <h3 className="disp text-[16px] text-slate-900" style={{ fontWeight: 700 }}>
                Devices Needing Attention
              </h3>
              <p className="text-[12px] text-slate-500">Disconnect lost, old, or unverified phones.</p>
            </div>
            <span className={`pill-badge ${flaggedCount > 0 ? 'pill-am' : 'pill-em'}`}>
              <ShieldAlert size={11} /> {flaggedCount > 0 ? `${flaggedCount} flagged` : 'All clear'}
            </span>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {endpoints.map((ep) => (
              <div
                key={ep.id}
                className={`px-5 py-3.5 flex items-center justify-between gap-3 ${ep.disconnected ? 'opacity-50' : 'row-hover'}`}
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-slate-900 truncate">{ep.device}</div>
                  <div className="text-[11.5px] text-slate-500">
                    {ep.owner} · {ep.disconnected ? 'Disconnected' : ep.reason}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={ep.disconnected}
                  onClick={() => onDisconnectEndpoint(ep.id)}
                  className={
                    ep.disconnected
                      ? 'btn-lt !h-8 !px-3 !text-[11.5px]'
                      : 'btn-lt !h-8 !px-3 !text-[11.5px] text-rose-700 hover:!bg-rose-50 hover:!border-rose-200'
                  }
                >
                  {ep.disconnected ? 'Removed' : 'Disconnect'}
                </button>
              </div>
            ))}
            {endpoints.length === 0 && (
              <div className="p-8 text-center text-[13px] text-slate-500">
                No flagged devices right now.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
