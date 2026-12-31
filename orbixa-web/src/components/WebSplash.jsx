import { useEffect, useState } from 'react';
import authBg from '../assets/auth-bg.png';
import orbixaIcon from '../assets/orbixa-icon.png';

export default function WebSplash({ onDone }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 2100);
    const t2 = setTimeout(() => onDone?.(), 2520);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      onClick={() => onDone?.()}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-[#EEF2FF] transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Orbixa loading splash"
    >
      {/* Matching ethereal glassmorphic waves background */}
      <img
        src={authBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover select-none"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(248,250,255,0.52) 50%, rgba(238,242,255,0.28) 100%)',
        }}
      />

      {/* Staggered sequence: 1. Logo → 2. Name → 3. Tagline */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div
          className="p-1 rounded-[30px] bg-white shadow-[0_22px_50px_-14px_rgba(79,70,229,0.34)]"
          style={{ animation: 'splashPop 0.55s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          <img
            src={orbixaIcon}
            alt="Orbixa logo"
            loading="eager"
            className="w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] rounded-[26px] object-cover block select-none"
          />
        </div>

        <h1
          className="mt-6 text-[42px] sm:text-[52px] font-extrabold tracking-[-0.04em] leading-none text-slate-900 select-none"
          style={{ animation: 'splashRise 0.48s cubic-bezier(0.22,1,0.36,1) 0.28s both' }}
        >
          Orb<span className="text-indigo-600">i</span>xa
        </h1>

        <div
          className="mt-2.5 flex items-center gap-2.5 text-[14.5px] sm:text-[16px] font-medium text-slate-600 select-none"
          style={{ animation: 'splashRise 0.48s cubic-bezier(0.22,1,0.36,1) 0.56s both' }}
        >
          <span>Chat</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
          <span>Collaborate</span>
          <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
          <span>Manage</span>
        </div>
      </div>

      {/* Slim minimal progress bar */}
      <div className="absolute bottom-11 left-1/2 -translate-x-1/2 z-10">
        <div className="w-36 h-1 rounded-full bg-indigo-600/15 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 via-indigo-600 to-cyan-500 animate-[splashLoad_2.1s_ease-out_forwards]" />
        </div>
      </div>
    </div>
  );
}
