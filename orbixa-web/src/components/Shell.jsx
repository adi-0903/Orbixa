import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Building2,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Search,
  ShieldCheck,
  User,
  Users,
  X,
} from 'lucide-react';
import { NAV_ITEMS, WORKSPACE } from '../data/mockData';
import orbixaIcon from '../assets/orbixa-icon.png';

const ICONS = {
  overview: LayoutDashboard,
  people: Users,
  channels: Megaphone,
  security: ShieldCheck,
  activity: Activity,
  settings: Building2,
};

export function OrbixaLogo({ size = 28 }) {
  return (
    <img
      src={orbixaIcon}
      alt="Orbixa"
      width={size}
      height={size}
      style={{ width: size, height: size, borderRadius: Math.max(6, Math.round(size * 0.28)), objectFit: 'cover', display: 'block', flexShrink: 0 }}
    />
  );
}

export default function Shell({
  activeId,
  onNavigate,
  onOpenPalette,
  workspace = WORKSPACE,
  currentUser,
  onSignOut,
  children,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const isOwnerRole = currentUser?.role === 'OWNER';
  const visibleNavItems = isOwnerRole ? NAV_ITEMS : NAV_ITEMS.filter((n) => !n.ownerOnly);
  const displayInitials = currentUser?.initials || 'EV';
  const displayName = currentUser?.name || 'Elena Vance';
  const displayEmail = currentUser?.email || 'elena.vance@kestrel.co';
  const displayRole = isOwnerRole ? 'Business Owner' : 'Workspace Admin';

  useEffect(() => {
    const onDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setProfileOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const go = (id) => {
    onNavigate(id);
    setMenuOpen(false);
    setProfileOpen(false);
  };

  return (
    <div className="orbixa-canvas flex flex-col">
      {/* Floating Airy Concept C Top Navigation Bar */}
      <header className="sticky top-0 z-30 px-4 sm:px-6 pt-3 pb-1">
        <div className="max-w-[1380px] mx-auto h-[60px] px-4 sm:px-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-[0_6px_28px_-12px_rgba(49,46,129,0.14),0_1px_2px_rgba(15,23,42,0.03)] flex items-center justify-between gap-4">
          {/* Left: Brand + Active Company */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <button
              type="button"
              onClick={() => go('overview')}
              className="flex items-center gap-2.5 text-left"
            >
              {workspace.logoUrl ? (
                <img
                  src={workspace.logoUrl}
                  alt={workspace.name}
                  className="w-8 h-8 rounded-xl object-cover border border-slate-200 shrink-0"
                />
              ) : (
                <OrbixaLogo size={32} />
              )}
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="disp text-[15.5px] text-slate-900" style={{ fontWeight: 800 }}>
                    Orbixa
                  </span>
                  <span className="text-slate-300 hidden sm:inline">/</span>
                  <span className="text-[13px] font-semibold text-slate-700 hidden sm:inline truncate max-w-[150px]">
                    {workspace.name}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 hidden sm:block truncate">
                  {workspace.url}
                </div>
              </div>
            </button>
          </div>

          {/* Center: Floating Pill Nav Items (6 for Owner, 3 clean daily tabs for Admin) */}
          <nav
            className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-full bg-slate-100/75 border border-slate-200/50"
            aria-label="Workspace navigation"
          >
            {visibleNavItems.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                    active
                      ? 'bg-white text-indigo-700 shadow-[0_2px_8px_rgba(79,70,229,0.14)] ring-1 ring-indigo-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Clean Search Icon Trigger + Unified Profile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPalette}
              className="h-9 w-9 sm:w-auto sm:px-3 rounded-full bg-slate-100/75 hover:bg-slate-200/70 inline-flex items-center justify-center gap-2 text-[12px] font-medium text-slate-600 transition-colors"
              title="Search (⌘K)"
              aria-label="Search workspace"
            >
              <Search size={14} className="text-slate-500" />
              <span className="hidden xl:inline text-slate-500">⌘K</span>
            </button>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="h-9 pl-1 pr-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200/80 inline-flex items-center gap-2 transition-all shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[10.5px] font-bold text-white shrink-0"
                  style={{
                    background: isOwnerRole
                      ? 'linear-gradient(135deg, #4F46E5, #7C3AED)'
                      : 'linear-gradient(135deg, #0284C7, #4F46E5)',
                  }}
                >
                  {displayInitials}
                </span>
                <span className="hidden sm:inline text-[12.5px] font-semibold text-slate-800 max-w-[110px] truncate">
                  {displayName.split(' ')[0]}
                </span>
                <ChevronDown
                  size={13}
                  className={`text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+10px)] w-60 rounded-2xl bg-white/98 backdrop-blur-md border border-slate-200/80 shadow-[0_18px_48px_-12px_rgba(15,23,42,0.22)] p-2 z-50"
                >
                  <div className="px-3 py-2.5 border-b border-slate-100">
                    <div className="text-[13px] font-bold text-slate-900 truncate">{displayName}</div>
                    <div className="text-[11px] text-slate-500 truncate">{displayEmail}</div>
                    <div className="mt-1.5">
                      <span className={`pill-badge ${isOwnerRole ? 'pill-ind' : 'pill-cy'}`}>
                        {displayRole}
                      </span>
                    </div>
                  </div>

                  <div className="py-1 space-y-0.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => go('profile')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                    >
                      <User size={14} className="text-slate-400" />
                      My Profile &amp; Security
                    </button>
                    {isOwnerRole && (
                      <>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => go('security')}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                        >
                          <ShieldCheck size={14} className="text-slate-400" />
                          Security &amp; Rules
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => go('settings')}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                        >
                          <Building2 size={14} className="text-slate-400" />
                          Company Settings
                        </button>
                      </>
                    )}
                  </div>

                  {onSignOut && (
                    <div className="pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileOpen(false);
                          onSignOut();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut size={14} />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {menuOpen && (
          <nav className="lg:hidden mt-2 max-w-[1380px] mx-auto p-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {visibleNavItems.map((item) => {
              const Icon = ICONS[item.id] || LayoutDashboard;
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-[12.5px] font-semibold text-left ${
                    active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={15} />
                  <span className="truncate flex-1">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-6 pt-5 pb-10">
        {children}
      </main>
    </div>
  );
}
