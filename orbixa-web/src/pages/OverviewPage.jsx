import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Megaphone,
  ShieldCheck,
  Smartphone,
  UserPlus,
} from 'lucide-react';
import {
  InteractiveActivityChart,
  InteractiveSecurityRing,
  InteractiveStorageDonut,
  InteractiveTeamBars,
} from '../components/Charts';

export default function OverviewPage({
  workspace,
  currentUser,
  employees,
  departments,
  announcements,
  auditLogs,
  policies,
  endpoints,
  onDisconnectEndpoint,
  onResendInvite,
  onNavigate,
}) {
  const [timeframe, setTimeframe] = useState('30D');
  const [checklistDismissed, setChecklistDismissed] = useState(false);
  const isOwner = currentUser?.role === 'OWNER';
  const showSetupChecklist =
    !checklistDismissed && (employees.length <= 1 || announcements.length === 0 || departments.length <= 1);
  const setupSteps = [
    {
      id: 'workspace',
      label: 'Workspace created & domain verified',
      done: true,
      action: () => onNavigate(isOwner ? 'settings' : 'overview'),
      cta: 'View',
    },
    {
      id: 'team',
      label: 'Create your first team',
      done: departments.length > 1,
      action: () => onNavigate('people'),
      cta: 'Go to Teams',
    },
    {
      id: 'member',
      label: 'Add your first team member',
      done: employees.length > 1,
      action: () => onNavigate('people', { openAdd: true }),
      cta: 'Add Employee',
    },
    {
      id: 'announce',
      label: 'Post a welcome update',
      done: announcements.length > 0,
      action: () => onNavigate('channels'),
      cta: 'Post Update',
    },
    ...(isOwner
      ? [
          {
            id: 'billing',
            label: 'Add billing email & tax ID',
            done: Boolean(workspace.billingEmail),
            action: () => onNavigate('settings'),
            cta: 'Open Settings',
          },
        ]
      : []),
  ];
  const setupDoneCount = setupSteps.filter((s) => s.done).length;
  const visibleEmployees = isOwner
    ? employees
    : employees.filter((e) => e.role !== 'OWNER' && (e.role !== 'ADMIN' || e.id === currentUser?.id));
  const activePeople = visibleEmployees.filter((e) => e.status === 'ACTIVE').length;
  const pendingInvites = visibleEmployees.filter((e) => e.status === 'INVITED');
  const totalDevices = visibleEmployees.reduce((s, e) => s + e.devices, 0);
  const flaggedDevices = endpoints.filter((e) => !e.disconnected);
  const attentionCount = flaggedDevices.length + pendingInvites.length;

  const breakdown = [
    { label: 'Two-factor login (MFA)', ok: policies.pkceS256, pts: 25 },
    { label: 'Block screenshots', ok: policies.screenshotShield, pts: 20 },
    { label: 'Face ID / Fingerprint', ok: policies.forceBiometric, pts: 20 },
    { label: 'Strip photo location', ok: policies.stripExif, pts: 15 },
    { label: 'Devices checked', ok: flaggedDevices.length === 0, pts: 20 },
  ];
  const securityScore = breakdown.reduce((s, b) => s + (b.ok ? b.pts : 0), 0);

  const periodTotal =
    timeframe === '30D' ? '14,820' : timeframe === '90D' ? '38,640' : '142,910';
  const periodDelta =
    timeframe === '30D' ? '+12.4%' : timeframe === '90D' ? '+28.2%' : '+164%';

  const firstName = (currentUser?.name || 'there').split(' ')[0];
  const latestAnn = announcements[0] || null;

  const sevDot = (sev) => {
    if (sev === 'rose') return '#E11D48';
    if (sev === 'amber') return '#D97706';
    if (sev === 'emerald') return '#10B981';
    if (sev === 'cyan') return '#0284C7';
    return '#4F46E5';
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Greeting Row + Quick Action Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
        <div>
          <h1 className="disp text-[28px] sm:text-[31px] text-[#0B1230] tracking-[-0.03em]" style={{ fontWeight: 800 }}>
            Welcome back, {firstName}
          </h1>
          <p className="text-[13.5px] text-slate-600 mt-1">
            <strong className="text-slate-900">{activePeople} of {visibleEmployees.length}</strong> people active
            <span className="mx-2 text-slate-300">·</span>
            <span className={attentionCount > 0 ? 'text-amber-700 font-medium' : 'text-emerald-700 font-medium'}>
              {attentionCount > 0 ? `${attentionCount} item${attentionCount === 1 ? '' : 's'} need review` : 'Everything looks good'}
            </span>
            <span className="mx-2 text-slate-300">·</span>
            <span className="text-emerald-700 font-medium">0 private chats readable</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('people', { openAdd: true })}
            className="h-10 px-4 rounded-full text-white text-[13px] font-semibold inline-flex items-center gap-2 shadow-[0_10px_24px_-8px_rgba(79,70,229,0.55)] hover:opacity-95 transition-all"
            style={{ background: 'linear-gradient(120deg, #4338CA 0%, #6D28D9 100%)' }}
          >
            <UserPlus size={14} /> Add Employee
          </button>
          <button
            type="button"
            onClick={() => onNavigate('channels')}
            className="h-10 px-4 rounded-full bg-white/95 border border-slate-200 hover:border-indigo-200 text-slate-800 text-[13px] font-semibold inline-flex items-center gap-2 shadow-xs transition-all"
          >
            <Megaphone size={14} className="text-indigo-600" /> Post Update
          </button>
          {isOwner && (
            <button
              type="button"
              onClick={() => onNavigate('security')}
              className="h-10 px-4 rounded-full bg-white/95 border border-slate-200 hover:border-indigo-200 text-slate-800 text-[13px] font-semibold inline-flex items-center gap-2 shadow-xs transition-all"
            >
              <ShieldCheck size={14} className="text-teal-600" /> Security Rules
            </button>
          )}
        </div>
      </div>

      {/* First-Time Workspace Setup Checklist */}
      {showSetupChecklist && (
        <section className="bento p-5 space-y-3 border-indigo-200/80 bg-gradient-to-r from-indigo-50/50 via-white to-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 800 }}>
                Finish setting up {workspace.name}
              </h2>
              <p className="text-[12px] text-slate-500">
                {setupDoneCount} of {setupSteps.length} steps complete
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChecklistDismissed(true)}
              className="text-[11.5px] font-semibold text-slate-500 hover:text-slate-800"
            >
              Dismiss
            </button>
          </div>
          <div className="h-1.5 rounded-full bg-indigo-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${Math.round((setupDoneCount / setupSteps.length) * 100)}%` }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5 pt-1">
            {setupSteps.map((step, i) => (
              <button
                key={step.id}
                type="button"
                onClick={step.action}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                  step.done
                    ? 'bg-emerald-50/50 border-emerald-200/80'
                    : 'bg-white border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={`w-5 h-5 rounded-full text-[10.5px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      step.done ? 'bg-emerald-600 text-white' : 'bg-indigo-100 text-indigo-700'
                    }`}
                  >
                    {step.done ? '✓' : i + 1}
                  </span>
                  <span className={`text-[12px] font-semibold leading-snug ${step.done ? 'text-emerald-900 line-through opacity-75' : 'text-slate-900'}`}>
                    {step.label}
                  </span>
                </div>
                {!step.done && (
                  <span className="text-[11px] font-semibold text-indigo-700 pl-7">{step.cta} →</span>
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Top Asymmetric Hero Bento (7-col Activity Centerpiece | 5-col Security + Attention Stack) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* 7-Col Centerpiece: Workspace Activity */}
        <section className="bento bento-lift xl:col-span-7 p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3 flex-1 min-w-[260px]">
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold text-slate-900">Workspace Activity</span>
                <span className="pill-badge pill-em">{periodDelta}</span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="disp text-[26px] text-slate-900 leading-none" style={{ fontWeight: 800 }}>
                    {periodTotal}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Messages (counts)</div>
                </div>
                <div>
                  <div className="disp text-[26px] text-slate-900 leading-none" style={{ fontWeight: 800 }}>
                    {activePeople}
                    <span className="text-[14px] text-slate-400 font-semibold ml-1">/ {visibleEmployees.length}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {pendingInvites.length} pending invite{pendingInvites.length === 1 ? '' : 's'}
                  </div>
                </div>
                <div>
                  <div className="disp text-[26px] text-slate-900 leading-none" style={{ fontWeight: 800 }}>
                    {workspace.storageUsedGb.toFixed(1)}
                    <span className="text-[13px] text-slate-400 font-semibold ml-1">GB</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    of {workspace.storageQuotaGb} GB used
                  </div>
                </div>
              </div>
            </div>

            <div className="seg-toggle !rounded-full !p-1 shrink-0">
              {['30D', '90D', '1Y'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                    timeframe === tf ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-indigo-700'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <InteractiveActivityChart timeframe={timeframe} />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-[11.5px]">
            <span className="font-semibold text-emerald-700">● 0 private chats readable</span>
            <span className="text-slate-500">Hover any point on the chart to inspect exact data</span>
          </div>
        </section>

        {/* 5-Col Right Stack: Security Ring + Needs Attention (Balanced, ZERO Dead Space) */}
        <div className="xl:col-span-5 flex flex-col gap-5">
          {/* Security Health Card */}
          <section className="bento bento-lift p-5 flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-[13px] font-semibold text-slate-500">Security Health</div>
              <div className="flex items-center gap-2.5">
                <span className="disp text-[34px] text-slate-900 leading-none" style={{ fontWeight: 800 }}>
                  {securityScore}%
                </span>
                <span className={`pill-badge ${securityScore >= 85 ? 'pill-em' : 'pill-am'}`}>
                  {securityScore >= 85 ? 'Strong protection' : 'Review rules'}
                </span>
              </div>
              <div className="text-[12px] text-slate-600 flex items-center gap-1.5 pt-1">
                <Smartphone size={13} className="text-slate-400" />
                <span>
                  {totalDevices} active devices
                  {flaggedDevices.length > 0 && (
                    <> · <strong className="text-amber-700">{flaggedDevices.length} need review</strong></>
                  )}
                </span>
              </div>
              <div className="text-[10.5px] text-indigo-600 font-medium">
                Hover the ring for score breakdown
              </div>
            </div>
            <InteractiveSecurityRing score={securityScore} breakdown={breakdown} />
          </section>

          {/* Needs Attention Card */}
          <section className="bento bento-lift p-5 flex-1 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
                Needs Attention
              </h2>
              <span className={`pill-badge ${attentionCount > 0 ? 'pill-am' : 'pill-em'}`}>
                {attentionCount > 0 ? `${attentionCount} item${attentionCount === 1 ? '' : 's'}` : 'All clear'}
              </span>
            </div>

            {attentionCount === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-6 gap-2">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <div className="text-[13.5px] font-bold text-slate-900">Everything looks great</div>
                <div className="text-[12px] text-slate-500">No flagged devices or pending invites.</div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {flaggedDevices.slice(0, 2).map((ep) => (
                  <div
                    key={ep.id}
                    className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-slate-900 truncate">
                        Disconnect {ep.owner.split(' ')[0]}&apos;s {ep.device.split(' · ')[0]}
                      </div>
                      <div className="text-[11.5px] text-slate-500 truncate mt-0.5">
                        {ep.reason} · {ep.os}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDisconnectEndpoint(ep.id)}
                      className="h-8 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11.5px] font-semibold shrink-0 transition-colors"
                    >
                      Disconnect
                    </button>
                  </div>
                ))}
                {pendingInvites.slice(0, 2).map((emp) => (
                  <div
                    key={emp.id}
                    className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-slate-900 truncate">
                        {emp.name} invite pending
                      </div>
                      <div className="text-[11.5px] text-slate-500 truncate mt-0.5">
                        {emp.dept || 'No team yet'} · {emp.email}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onResendInvite(emp)}
                      className="h-8 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11.5px] font-semibold shrink-0 transition-colors"
                    >
                      Resend
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Bottom 3-Column Bento: Team Pulse | Storage Mix + Latest Announcement | Recent Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Team Pulse (Hoverable Bars) */}
        <section className="bento bento-lift p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
              Team Pulse
            </h2>
            <span className="text-[11.5px] text-slate-500 font-medium">
              {departments.length} teams · hover bars
            </span>
          </div>
          <InteractiveTeamBars departments={departments} />
        </section>

        {/* Storage Donut + Latest Announcement */}
        <section className="bento bento-lift p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
                Storage Breakdown
              </h2>
              <span className="text-[11.5px] font-semibold text-indigo-600">
                {workspace.storageUsedGb.toFixed(1)} / {workspace.storageQuotaGb} GB
              </span>
            </div>
            <InteractiveStorageDonut
              usedGb={workspace.storageUsedGb}
              quotaGb={workspace.storageQuotaGb}
            />
          </div>

          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                Latest Update
              </span>
              <button
                type="button"
                onClick={() => onNavigate('channels')}
                className="text-[11.5px] font-semibold text-indigo-600 hover:underline"
              >
                Post new →
              </button>
            </div>
            {latestAnn ? (
              <div>
                <div className="text-[13px] font-bold text-slate-900 truncate">{latestAnn.title}</div>
                <div className="text-[11.5px] text-slate-500 line-clamp-1 mt-0.5">{latestAnn.body}</div>
              </div>
            ) : (
              <div className="text-[12px] text-slate-500">No announcements posted yet.</div>
            )}
          </div>
        </section>

        {/* Recent Actions */}
        <section className="bento bento-lift p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <h2 className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 700 }}>
              Recent Actions
            </h2>
            {isOwner && (
              <button
                type="button"
                onClick={() => onNavigate('activity')}
                className="text-[12px] font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
              >
                Activity Log <ArrowRight size={12} />
              </button>
            )}
          </div>
          <div className="space-y-3 flex-1">
            {auditLogs.slice(0, 4).map((log) =>
              isOwner ? (
                <button
                  key={log.id}
                  type="button"
                  onClick={() => onNavigate('activity')}
                  className="w-full flex items-start gap-2.5 text-left group"
                >
                  <span
                    className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                    style={{ background: sevDot(log.sev) }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-medium text-slate-800 group-hover:text-indigo-700 leading-snug transition-colors">
                      {log.action}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{log.timeLabel}</div>
                  </div>
                </button>
              ) : (
                <div key={log.id} className="w-full flex items-start gap-2.5 text-left">
                  <span
                    className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                    style={{ background: sevDot(log.sev) }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-medium text-slate-800 leading-snug">
                      {log.action}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{log.timeLabel}</div>
                  </div>
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
