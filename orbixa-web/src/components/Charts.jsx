import { useState } from 'react';

/* ==================== 1. INTERACTIVE ACTIVITY AREA CHART (EMPTY UNTIL BACKEND CONNECTED) ==================== */
export function InteractiveActivityChart({ data = [] }) {
  if (!data || data.length < 2) {
    return (
      <div className="w-full h-[225px] rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 flex flex-col items-center justify-center text-center px-6">
        <div className="text-[13px] font-semibold text-slate-700">No activity data yet</div>
        <div className="text-[11.5px] text-slate-500 mt-1 max-w-xs">
          Connect a backend API to view real workspace message counts over time.
        </div>
      </div>
    );
  }
  return null;
}

/* ==================== 2. INTERACTIVE SECURITY RING (HOVER BREAKDOWN) ==================== */
export function InteractiveSecurityRing({ score = 0, breakdown = [] }) {
  const [hovered, setHovered] = useState(false);
  const size = 94;
  const stroke = 9;
  const r = (size - stroke * 2) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, Math.max(0, score / 100));

  return (
    <div
      className="relative shrink-0 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`transition-transform duration-200 ${hovered ? 'scale-105' : ''}`}
      >
        <defs>
          <linearGradient id="secRingG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEF2F7" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#secRingG)"
          strokeWidth={hovered ? stroke + 1.5 : stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-all duration-300"
        />
        <text
          x={size / 2}
          y={size / 2 + 5}
          textAnchor="middle"
          fill="#0F172A"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="19"
          fontWeight="800"
        >
          {score}
        </text>
      </svg>

      {hovered && (
        <div className="chart-tip absolute right-0 top-[calc(100%+8px)] w-[210px] space-y-1.5">
          <div className="text-[10.5px] font-bold text-indigo-300">Score Breakdown ({score}/100)</div>
          {breakdown.map((item) => (
            <div key={item.label} className="flex justify-between text-[11px] gap-2">
              <span className="text-slate-300">{item.label}</span>
              <span className={`font-bold ${item.ok ? 'text-emerald-400' : 'text-amber-400'}`}>
                {item.ok ? `+${item.pts}` : '0'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==================== 3. INTERACTIVE TEAM PULSE BARS (HOVER TOOLTIP) ==================== */
export function InteractiveTeamBars({ departments = [] }) {
  const [hoverId, setHoverId] = useState(null);

  if (departments.length === 0) {
    return (
      <div className="py-8 text-center text-[12px] text-slate-500">
        No teams created yet.
      </div>
    );
  }

  const maxSeats = Math.max(...departments.map((d) => d.seats), 1);

  return (
    <div className="space-y-3" onMouseLeave={() => setHoverId(null)}>
      {departments.map((d) => {
        const pct = Math.min(100, Math.round((d.seats / maxSeats) * 100));
        const activePct = d.seats > 0 ? Math.min(100, Math.max(20, Math.round((d.seats / Math.max(d.seats + 1, 1)) * 100))) : 0;
        const isHot = hoverId === d.id;
        return (
          <div
            key={d.id}
            className="relative group cursor-pointer"
            onMouseEnter={() => setHoverId(d.id)}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                  style={{ background: d.color }}
                >
                  {d.name.slice(0, 2).toUpperCase()}
                </span>
                <span className={`text-[12.5px] font-semibold truncate transition-colors ${isHot ? 'text-indigo-700' : 'text-slate-800'}`}>
                  {d.name}
                </span>
              </div>
              <span className="text-[11.5px] font-semibold text-slate-600 shrink-0">
                {d.seats} member{d.seats === 1 ? '' : 's'}
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.max(pct, d.seats > 0 ? 10 : 0)}%`,
                  background: d.color,
                  opacity: hoverId && !isHot ? 0.35 : 1,
                }}
              />
            </div>

            {isHot && (
              <div className="chart-tip absolute left-1/2 -translate-x-1/2 -top-[62px] whitespace-nowrap">
                <div className="text-[11px] font-bold text-white">{d.name} · Lead: {d.manager}</div>
                <div className="text-[10px] text-slate-300 mt-0.5">
                  {d.seats} people ({activePct}% active) · {d.channels} channels · {d.storageGb.toFixed(1)} GB
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ==================== 4. INTERACTIVE STORAGE DONUT (HOVER TOOLTIP) ==================== */
export function InteractiveStorageDonut({ usedGb = 0, quotaGb = 100 }) {
  const safeQuota = quotaGb > 0 ? quotaGb : 100;
  const segments = [
    { label: 'Files & Docs', gb: Number((usedGb * 0.61).toFixed(1)), color: '#4F46E5' },
    { label: 'Photos & Media', gb: Number((usedGb * 0.25).toFixed(1)), color: '#0284C7' },
    { label: 'Voice Notes', gb: Number((usedGb * 0.14).toFixed(1)), color: '#0D9488' },
    { label: 'Free Space', gb: Number(Math.max(0, safeQuota - usedGb).toFixed(1)), color: '#E2E8F0' },
  ];
  const [hoverIdx, setHoverIdx] = useState(null);
  const size = 92;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.gb, 0) || 1;
  const arcs = segments.reduce((list, seg) => {
    const start = list.length ? list[list.length - 1].end : 0;
    const len = (seg.gb / total) * c;
    return [...list, { seg, len, dashOffset: -start, end: start + len }];
  }, []);
  const active = hoverIdx !== null ? segments[hoverIdx] : null;

  return (
    <div className="relative flex items-center gap-4" onMouseLeave={() => setHoverIdx(null)}>
      <div className="relative shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {arcs.map(({ seg, len, dashOffset }, i) => {
            const isHot = hoverIdx === i;
            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHot ? stroke + 3 : stroke}
                strokeDasharray={`${Math.max(0, len - 1.5)} ${c}`}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                className="cursor-pointer transition-all duration-200"
                opacity={hoverIdx !== null && !isHot ? 0.45 : 1}
                onMouseEnter={() => setHoverIdx(i)}
              />
            );
          })}
          <text x={size / 2} y={size / 2 + 2} textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans" fontSize="13.5" fontWeight="800">
            {active ? `${active.gb}` : `${Math.round((usedGb / safeQuota) * 100)}%`}
          </text>
          <text x={size / 2} y={size / 2 + 14} textAnchor="middle" fill="#64748B" fontFamily="Inter" fontSize="8.5" fontWeight="600">
            {active ? 'GB' : 'USED'}
          </text>
        </svg>
      </div>

      <div className="flex-1 space-y-1.5 text-[11.5px]">
        {segments.slice(0, 3).map((seg, i) => (
          <div
            key={seg.label}
            onMouseEnter={() => setHoverIdx(i)}
            className={`flex items-center justify-between gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${
              hoverIdx === i ? 'bg-indigo-50 text-indigo-900' : 'text-slate-600'
            }`}
          >
            <span className="flex items-center gap-1.5 truncate">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: seg.color }} />
              {seg.label}
            </span>
            <span className="font-bold text-slate-900 shrink-0">{seg.gb} GB</span>
          </div>
        ))}
      </div>

      {active && (
        <div className="chart-tip absolute left-0 -top-[46px] whitespace-nowrap">
          <div className="text-[11px] font-bold text-white">
            {active.label}: {active.gb} GB ({Math.round((active.gb / safeQuota) * 100)}%)
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 5. RETENTION STORAGE CURVE (EMPTY UNTIL BACKEND CONNECTED) ==================== */
export function RetentionStorageCurve({ activeDays = 90 }) {
  return (
    <div className="w-full h-44 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 flex flex-col items-center justify-center text-center px-6">
      <div className="text-[13px] font-semibold text-slate-700">Retention policy: {activeDays} days</div>
      <div className="text-[11.5px] text-slate-500 mt-1 max-w-xs">
        Storage projection will populate once live workspace metrics are connected.
      </div>
    </div>
  );
}

/* ==================== 6. ACTIVITY BAR HISTOGRAM (EMPTY UNTIL BACKEND CONNECTED) ==================== */
export function EventVolumeHistogram() {
  return (
    <div className="w-full h-40 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 flex flex-col items-center justify-center text-center px-6">
      <div className="text-[13px] font-semibold text-slate-700">No events recorded yet</div>
      <div className="text-[11.5px] text-slate-500 mt-1 max-w-xs">
        Daily event volume will appear here as activity is logged.
      </div>
    </div>
  );
}
