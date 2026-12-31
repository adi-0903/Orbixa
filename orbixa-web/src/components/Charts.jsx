import { useState } from 'react';

function buildSmoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0[0] + p1[0]) / 2).toFixed(1);
    d += ` C ${cx} ${p0[1].toFixed(1)}, ${cx} ${p1[1].toFixed(1)}, ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return d;
}

/* ==================== 1. INTERACTIVE ACTIVITY AREA CHART (HOVER TOOLTIP) ==================== */
export function InteractiveActivityChart({ timeframe = '30D' }) {
  const datasets = {
    '30D': [
      { date: 'Dec 1', messages: 268, active: 36, note: 'Steady start' },
      { date: 'Dec 5', messages: 324, active: 39, note: '+21% vs Dec 1' },
      { date: 'Dec 9', messages: 302, active: 38, note: 'Weekend dip' },
      { date: 'Dec 13', messages: 428, active: 42, note: 'Product sync' },
      { date: 'Dec 17', messages: 412, active: 41, note: 'Normal volume' },
      { date: 'Dec 21', messages: 544, active: 45, note: 'Release week' },
      { date: 'Dec 24', messages: 612, active: 46, note: 'Peak day' },
      { date: 'Dec 27', messages: 578, active: 44, note: 'High activity' },
      { date: 'Dec 30', messages: 636, active: 46, note: 'Today (live)' },
    ],
    '90D': [
      { date: 'Oct 1', messages: 185, active: 28, note: 'Baseline' },
      { date: 'Oct 15', messages: 242, active: 31, note: 'New hires joined' },
      { date: 'Nov 1', messages: 298, active: 35, note: '+23% MoM' },
      { date: 'Nov 15', messages: 364, active: 39, note: 'Design launch' },
      { date: 'Dec 1', messages: 412, active: 42, note: 'Growing adoption' },
      { date: 'Dec 15', messages: 528, active: 44, note: 'Strong engagement' },
      { date: 'Dec 30', messages: 636, active: 46, note: 'All-time high' },
    ],
    '1Y': [
      { date: 'Feb', messages: 94, active: 14, note: 'Pilot team' },
      { date: 'Apr', messages: 162, active: 21, note: 'Ops onboarded' },
      { date: 'Jun', messages: 238, active: 27, note: 'Design joined' },
      { date: 'Aug', messages: 342, active: 34, note: 'Security rollout' },
      { date: 'Oct', messages: 458, active: 40, note: 'Company-wide' },
      { date: 'Nov', messages: 544, active: 44, note: 'Peak quarter' },
      { date: 'Dec', messages: 636, active: 46, note: '46 / 48 active' },
    ],
  };

  const data = datasets[timeframe] || datasets['30D'];
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 700;
  const H = 225;
  const left = 18;
  const right = 682;
  const top = 26;
  const bottom = 188;
  const maxVal = Math.max(...data.map((d) => d.messages)) * 1.16;

  const pts = data.map((d, i) => [
    left + (i / (data.length - 1)) * (right - left),
    bottom - (d.messages / maxVal) * (bottom - top),
  ]);

  const curve = buildSmoothPath(pts);
  const area = `${curve} L ${right} ${bottom} L ${left} ${bottom} Z`;
  const activeIdx = hoverIdx;
  const activePt = activeIdx !== null ? pts[activeIdx] : null;
  const activeDatum = activeIdx !== null ? data[activeIdx] : null;

  const tipLeftPct = activePt ? Math.min(82, Math.max(18, (activePt[0] / W) * 100)) : 50;
  const tipTopPct = activePt ? Math.max(2, ((activePt[1] - 66) / H) * 100) : 10;

  return (
    <div
      className="relative w-full select-none"
      onMouseLeave={() => setHoverIdx(null)}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[225px] overflow-visible" role="img" aria-label="Workspace activity chart">
        <defs>
          <linearGradient id="actAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#8B5CF6" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="actLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        {/* Faint horizontal gridlines only */}
        {[0.25, 0.5, 0.75, 1].map((f) => {
          const y = bottom - f * (bottom - top);
          return <line key={f} x1={left} x2={right} y1={y} y2={y} stroke="#EEF2F7" strokeWidth="1" />;
        })}
        <line x1={left} x2={right} y1={bottom} y2={bottom} stroke="#E2E8F0" strokeWidth="1" />

        <path d={area} fill="url(#actAreaGrad)" />
        <path d={curve} fill="none" stroke="url(#actLineGrad)" strokeWidth="3" strokeLinecap="round" />

        {/* Vertical crosshair on hover */}
        {activePt && (
          <line
            x1={activePt[0]}
            x2={activePt[0]}
            y1={top - 6}
            y2={bottom}
            stroke="#6366F1"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.55"
          />
        )}

        {/* Dots */}
        {pts.map((p, i) => {
          const isHot = i === activeIdx;
          return (
            <g key={i}>
              {isHot && <circle cx={p[0]} cy={p[1]} r="11" fill="#6366F1" fillOpacity="0.18" />}
              <circle
                cx={p[0]}
                cy={p[1]}
                r={isHot ? 5.5 : i === pts.length - 1 ? 4.2 : 0}
                fill="#FFFFFF"
                stroke="#4F46E5"
                strokeWidth="2.5"
              />
            </g>
          );
        })}

        {/* X-axis labels (show evenly spaced labels) */}
        {data.map((d, i) => {
          const show = data.length <= 7 || i % 2 === 0 || i === data.length - 1;
          if (!show) return null;
          return (
            <text
              key={d.date}
              x={pts[i][0]}
              y={H - 12}
              textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
              fill={i === activeIdx ? '#4F46E5' : '#64748B'}
              fontFamily="Inter, sans-serif"
              fontSize="11"
              fontWeight={i === activeIdx ? '700' : '500'}
            >
              {d.date}
            </text>
          );
        })}

        {/* Invisible wide hover hit-zones for silky pointer snapping */}
        {pts.map((p, i) => {
          const prevX = i === 0 ? 0 : (pts[i - 1][0] + p[0]) / 2;
          const nextX = i === pts.length - 1 ? W : (p[0] + pts[i + 1][0]) / 2;
          return (
            <rect
              key={`hit-${i}`}
              x={prevX}
              y={0}
              width={nextX - prevX}
              height={H}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => setHoverIdx(i)}
            />
          );
        })}
      </svg>

      {/* Dynamic Floating Dark Tooltip */}
      {activeDatum && activePt && (
        <div
          className="chart-tip absolute -translate-x-1/2 whitespace-nowrap transition-[left,top] duration-75"
          style={{ left: `${tipLeftPct}%`, top: `${tipTopPct}%` }}
        >
          <div className="text-[10px] font-semibold text-indigo-300">{activeDatum.date} · {activeDatum.note}</div>
          <div className="text-[13.5px] font-bold text-white mt-0.5">
            {activeDatum.messages.toLocaleString()} messages
          </div>
          <div className="text-[10px] text-slate-300">{activeDatum.active} active people · 0 readable</div>
        </div>
      )}
    </div>
  );
}

/* ==================== 2. INTERACTIVE SECURITY RING (HOVER BREAKDOWN) ==================== */
export function InteractiveSecurityRing({ score = 92, breakdown = [] }) {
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
export function InteractiveTeamBars({ departments }) {
  const [hoverId, setHoverId] = useState(null);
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
                  width: `${Math.max(pct, 10)}%`,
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
export function InteractiveStorageDonut({ usedGb = 18.4, quotaGb = 100 }) {
  const segments = [
    { label: 'Files & Docs', gb: Number((usedGb * 0.61).toFixed(1)), color: '#4F46E5' },
    { label: 'Photos & Media', gb: Number((usedGb * 0.25).toFixed(1)), color: '#0284C7' },
    { label: 'Voice Notes', gb: Number((usedGb * 0.14).toFixed(1)), color: '#0D9488' },
    { label: 'Free Space', gb: Number(Math.max(0, quotaGb - usedGb).toFixed(1)), color: '#E2E8F0' },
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
            {active ? `${active.gb}` : `${Math.round((usedGb / quotaGb) * 100)}%`}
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
            {active.label}: {active.gb} GB ({Math.round((active.gb / quotaGb) * 100)}%)
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 5. RETENTION STORAGE CURVE (HOVER TOOLTIP) ==================== */
export function RetentionStorageCurve({ activeDays }) {
  const pts = [
    { d: 30, label: '30 days', gb: 6.8, x: 75 },
    { d: 90, label: '90 days', gb: 18.4, x: 235 },
    { d: 180, label: '180 days', gb: 34.2, x: 395 },
    { d: 365, label: '1 year', gb: 68.5, x: 555 },
  ];
  const [hoverD, setHoverD] = useState(null);
  const mapY = (gb) => 152 - (gb / 100) * 128;
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${mapY(p.gb)}`).join(' ');
  const area = `${line} L555,152 L75,152 Z`;
  const active = pts.find((p) => p.d === (hoverD ?? activeDays)) || pts[1];

  return (
    <div className="relative w-full" onMouseLeave={() => setHoverD(null)}>
      <svg viewBox="0 0 620 180" className="w-full h-44">
        <defs>
          <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="40" x2="590" y1={mapY(100)} y2={mapY(100)} stroke="#E11D48" strokeDasharray="5 4" strokeOpacity="0.55" />
        <text x="588" y={mapY(100) - 5} textAnchor="end" fill="#BE123C" fontFamily="Inter" fontSize="9.5" fontWeight="700">
          100 GB limit
        </text>
        {[0, 25, 50, 75].map((t) => (
          <g key={t}>
            <line x1="40" x2="590" y1={mapY(t)} y2={mapY(t)} stroke={t === 0 ? '#CBD5E1' : '#EEF2F7'} />
            <text x="34" y={mapY(t) + 3} textAnchor="end" fill="#64748B" fontFamily="Inter" fontSize="9.5">{t} GB</text>
          </g>
        ))}
        <path d={area} fill="url(#retGrad)" />
        <path d={line} fill="none" stroke="#4F46E5" strokeWidth="2.6" strokeLinecap="round" />
        {pts.map((p) => {
          const isSel = p.d === activeDays;
          const isHot = p.d === hoverD;
          return (
            <g key={p.d} className="cursor-pointer" onMouseEnter={() => setHoverD(p.d)}>
              <rect x={p.x - 45} y={10} width="90" height="165" fill="transparent" />
              {(isSel || isHot) && <circle cx={p.x} cy={mapY(p.gb)} r="12" fill="#4F46E5" fillOpacity={isHot ? '0.24' : '0.14'} />}
              <circle cx={p.x} cy={mapY(p.gb)} r={isSel || isHot ? 5.5 : 4} fill={isSel || isHot ? '#4F46E5' : '#FFFFFF'} stroke="#4F46E5" strokeWidth="2.2" />
              <text x={p.x} y={mapY(p.gb) - 12} textAnchor="middle" fill={isSel || isHot ? '#0F172A' : '#64748B'} fontFamily="Inter" fontSize="10" fontWeight="700">
                {p.gb} GB
              </text>
              <text x={p.x} y="170" textAnchor="middle" fill={isSel || isHot ? '#4338CA' : '#64748B'} fontFamily="Inter" fontSize="10" fontWeight="600">
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      {hoverD !== null && (
        <div
          className="chart-tip absolute -translate-x-1/2 whitespace-nowrap"
          style={{ left: `${(active.x / 620) * 100}%`, top: `${Math.max(0, ((mapY(active.gb) - 56) / 180) * 100)}%` }}
        >
          <div className="text-[11px] font-bold text-white">
            Keep {active.label}: ~{active.gb} GB ({active.gb}% of quota)
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 6. ACTIVITY BAR HISTOGRAM (HOVER TOOLTIP) ==================== */
export function EventVolumeHistogram() {
  const days = [
    { d: 'Dec 24', sso: 42, sec: 12, ppl: 8, rem: 2 },
    { d: 'Dec 25', sso: 28, sec: 6, ppl: 4, rem: 0 },
    { d: 'Dec 26', sso: 54, sec: 16, ppl: 10, rem: 3 },
    { d: 'Dec 27', sso: 62, sec: 18, ppl: 12, rem: 1 },
    { d: 'Dec 28', sso: 48, sec: 14, ppl: 9, rem: 2 },
    { d: 'Dec 29', sso: 71, sec: 22, ppl: 15, rem: 4 },
    { d: 'Dec 30', sso: 88, sec: 32, ppl: 20, rem: 8 },
  ];
  const [hoverIdx, setHoverIdx] = useState(null);
  const bot = 128;
  const max = 160;
  const active = hoverIdx !== null ? days[hoverIdx] : null;
  const activeTotal = active ? active.sso + active.sec + active.ppl + active.rem : 0;

  return (
    <div className="relative w-full" onMouseLeave={() => setHoverIdx(null)}>
      <svg viewBox="0 0 640 152" className="w-full h-40">
        {[0, 40, 80, 120, 160].map((t) => {
          const y = bot - (t / max) * 108;
          return (
            <g key={t}>
              <line x1="34" x2="626" y1={y} y2={y} stroke={t === 0 ? '#CBD5E1' : '#EEF2F7'} />
              <text x="28" y={y + 3} textAnchor="end" fill="#64748B" fontFamily="Inter" fontSize="9.5">{t}</text>
            </g>
          );
        })}
        {days.map((item, i) => {
          const x = 58 + i * 82;
          const h1 = (item.sso / max) * 108;
          const h2 = (item.sec / max) * 108;
          const h3 = (item.ppl / max) * 108;
          const h4 = (item.rem / max) * 108;
          const isHot = hoverIdx === i;
          const dim = hoverIdx !== null && !isHot;
          return (
            <g
              key={item.d}
              className="cursor-pointer"
              opacity={dim ? 0.35 : 1}
              onMouseEnter={() => setHoverIdx(i)}
            >
              <rect x={x - 14} y={10} width="62" height={bot} fill="transparent" />
              <rect x={x} y={bot - h1} width="34" height={h1} rx="4" fill="#0284C7" />
              <rect x={x} y={bot - h1 - h2 - 1.5} width="34" height={h2} rx="4" fill="#4F46E5" />
              <rect x={x} y={bot - h1 - h2 - h3 - 3} width="34" height={h3} rx="4" fill="#0D9488" />
              {h4 > 0 && <rect x={x} y={bot - h1 - h2 - h3 - h4 - 4.5} width="34" height={h4} rx="4" fill="#E11D48" />}
              <text x={x + 17} y="145" textAnchor="middle" fill={isHot ? '#4F46E5' : '#64748B'} fontFamily="Inter" fontSize="10" fontWeight={isHot ? '700' : '500'}>
                {item.d}
              </text>
            </g>
          );
        })}
      </svg>

      {active && (
        <div
          className="chart-tip absolute -translate-x-1/2 whitespace-nowrap top-0"
          style={{ left: `${((75 + hoverIdx * 82) / 640) * 100}%` }}
        >
          <div className="text-[10.5px] font-bold text-indigo-300">{active.d} · {activeTotal} events</div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[10px] mt-1">
            <span className="text-sky-300">Sign-ins: {active.sso}</span>
            <span className="text-indigo-200">Security: {active.sec}</span>
            <span className="text-emerald-300">People: {active.ppl}</span>
            <span className="text-rose-300">Removals: {active.rem}</span>
          </div>
        </div>
      )}
    </div>
  );
}
