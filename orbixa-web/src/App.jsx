import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Lock, X } from 'lucide-react';
import CommandPalette from './components/CommandPalette';
import Shell from './components/Shell';
import WebSplash from './components/WebSplash';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CHANNELS,
  INITIAL_DEPARTMENTS,
  INITIAL_EMPLOYEES,
  INITIAL_ENDPOINTS,
  NAV_ITEMS,
  WORKSPACE,
} from './data/mockData';
import ActivityPage from './pages/ActivityPage';
import AuthPage from './pages/AuthPage';
import ChannelsPage from './pages/ChannelsPage';
import CompanySettingsPage from './pages/CompanySettingsPage';
import MemberPortalPage from './pages/MemberPortalPage';
import OverviewPage from './pages/OverviewPage';
import PeoplePage from './pages/PeoplePage';
import ProfilePage from './pages/ProfilePage';
import SecurityPage from './pages/SecurityPage';

const VALID_IDS = new Set([...NAV_ITEMS.map((n) => n.id), 'profile']);
const OWNER_IDS = new Set(NAV_ITEMS.filter((n) => n.ownerOnly).map((n) => n.id));
const AUTH_MODES = new Set(['login', 'signup']);
const TONES = ['#4F46E5', '#0284C7', '#0D9488', '#7C3AED', '#D97706'];
const TEAM_COLORS = ['#4F46E5', '#0284C7', '#0D9488', '#7C3AED', '#D97706'];

function readHashSegment() {
  return window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
}

function makeInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function timeNowLabel() {
  const d = new Date();
  return `Today, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function App() {
  const initialHash = readHashSegment();
  const [showSplash, setShowSplash] = useState(true);
  const [authMode, setAuthMode] = useState(AUTH_MODES.has(initialHash) ? initialHash : 'login');
  const [currentUser, setCurrentUser] = useState(null);
  const [activeId, setActiveId] = useState(VALID_IDS.has(initialHash) ? initialHash : 'overview');
  const [pendingAction, setPendingAction] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [workspace, setWorkspace] = useState(WORKSPACE);
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [channels, setChannels] = useState(INITIAL_CHANNELS);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [endpoints, setEndpoints] = useState(INITIAL_ENDPOINTS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [policies, setPolicies] = useState({
    googleSso: true,
    microsoftSso: true,
    ssoOnly: false,
    pkceS256: true,
    retentionDays: 90,
    fileMaxMb: 50,
    voiceMaxMb: 25,
    screenshotShield: true,
    forceBiometric: true,
    stripExif: true,
  });

  const [toasts, setToasts] = useState([]);
  const toastSeq = useRef(1);

  const onToast = useCallback((message) => {
    const id = toastSeq.current++;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const appendAudit = useCallback(
    (category, sev, action, target, meta = {}, actorUser) => {
      const actorName = actorUser?.name || currentUser?.name || 'System';
      const actorEmail = actorUser?.email || currentUser?.email || 'system@orbixa';
      setAuditLogs((prev) => {
        const nextId = (prev[0]?.id ?? 0) + 1;
        return [
          {
            id: nextId,
            ts: new Date().toISOString(),
            timeLabel: timeNowLabel(),
            category,
            sev,
            action,
            actor: actorName,
            actorEmail,
            target,
            meta: { workspace_id: workspace.orgId, ...meta, private_messages_read: 0 },
          },
          ...prev,
        ];
      });
    },
    [currentUser, workspace.orgId]
  );

  const setHash = useCallback((seg) => {
    const target = `#/${seg}`;
    if (window.location.hash !== target) {
      window.location.hash = target;
    }
  }, []);

  const navigate = useCallback(
    (id, action = null) => {
      const next = VALID_IDS.has(id) ? id : 'overview';
      setActiveId(next);
      if (action) setPendingAction(action);
      setHash(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [setHash]
  );

  const changeAuthMode = useCallback(
    (nextMode) => {
      const safe = AUTH_MODES.has(nextMode) ? nextMode : 'login';
      setAuthMode(safe);
      setHash(safe);
    },
    [setHash]
  );

  useEffect(() => {
    const onHash = () => {
      const seg = readHashSegment();
      if (AUTH_MODES.has(seg)) {
        setAuthMode(seg);
      } else if (VALID_IDS.has(seg)) {
        setActiveId(seg);
      }
    };
    window.addEventListener('hashchange', onHash);
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/login');
    }
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (!currentUser || (currentUser.role !== 'OWNER' && currentUser.role !== 'ADMIN')) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentUser]);

  // Auth
  const handleSignIn = (user, method) => {
    setCurrentUser(user);
    appendAudit('Security', 'emerald', `Signed in via ${method.replace('_', ' ')}`, user.name, { method }, user);
    if (user.role === 'OWNER' || user.role === 'ADMIN') {
      const nextRoute = OWNER_IDS.has(activeId) && user.role !== 'OWNER' ? 'overview' : activeId;
      navigate(nextRoute);
      onToast(`Signed in as ${user.name}.`);
    } else {
      setHash('member');
      onToast(`Signed in as ${user.name}.`);
    }
  };

  const handleCompleteOnboarding = ({
    companyName,
    slug,
    domain,
    industry,
    teamSize,
    region,
    ownerName,
    jobTitle,
    ownerEmail,
    phone,
    orgId,
    txtToken,
  }) => {
    const newWorkspace = {
      name: companyName,
      slug,
      domain,
      url: `${slug}.orbixa.app`,
      logoUrl: null,
      address: { street: '', city: '', state: '', postalCode: '', country: '' },
      companyPhone: phone,
      ownerPhone: phone,
      billingEmail: ownerEmail,
      taxId: '',
      orgId,
      industry,
      teamSize,
      region,
      rootKey: `${orgId.slice(4, 8)}…${txtToken.slice(-4)}`,
      createdAt: 'Just now',
      rlsMode: 'FORCED',
      planId: 'starter',
      billingCycle: 'yearly',
      planLabel: 'Starter Plan',
      planPrice: '$588 / year',
      seatLimit: 50,
      storageQuotaGb: 100,
      storageUsedGb: 0,
      nextBillingDate: 'Feb 1, 2027',
      auditCheckpoints: 1,
      lastVerifiedText: 'Verified just now',
      txtToken,
    };
    const ownerInitials = makeInitials(ownerName);
    const newOwner = {
      id: `${slug.slice(0, 2).toUpperCase()}-001`,
      name: ownerName,
      initials: ownerInitials,
      email: ownerEmail,
      phone,
      jobTitle,
      dept: 'Executive',
      role: 'OWNER',
      devices: 1,
      os: 'Web',
      city: region.split(' — ')[0],
      lastActive: 'Online now',
      status: 'ACTIVE',
      mfa: true,
      hwKey: false,
      tenureMo: 0,
      tone: '#0E121B',
    };
    // STRICT ISOLATION: new company sees ZERO data from any other company
    setWorkspace(newWorkspace);
    setDepartments([
      {
        id: 'exec',
        name: 'Executive',
        manager: ownerName,
        managerInitials: ownerInitials,
        seats: 1,
        devices: 1,
        channels: 1,
        storageGb: 0,
        color: '#4F46E5',
        broadcastEnabled: true,
        subs: [],
      },
    ]);
    setEmployees([newOwner]);
    setChannels([
      { id: 'ch-1', name: '#company-updates', type: 'ANNOUNCEMENT', dept: 'Everyone', members: 1, max: 1, updated: 'Just now', active: true },
    ]);
    setAnnouncements([]);
    setEndpoints([]);
    setAuditLogs([
      {
        id: 1,
        ts: new Date().toISOString(),
        timeLabel: timeNowLabel(),
        category: 'Settings',
        sev: 'emerald',
        action: `Created isolated workspace ${newWorkspace.url}`,
        actor: ownerName,
        actorEmail: ownerEmail,
        target: newWorkspace.name,
        meta: { workspace_id: orgId, domain, region, industry, team_size: teamSize, private_messages_read: 0 },
      },
    ]);
    setCurrentUser(newOwner);
    navigate('overview');
    onToast(`Welcome! ${newWorkspace.name} is ready — add your team in People & Teams.`);
  };

  const handleSignOut = () => {
    setPaletteOpen(false);
    setCurrentUser(null);
    setAuthMode('login');
    setHash('login');
    onToast('Signed out.');
  };

  // People & Teams actions
  const canAddSeats = (count = 1) => {
    if (!workspace.seatLimit) return true;
    return employees.length + count <= workspace.seatLimit;
  };

  const handleCreateEmployee = ({ name, email, jobTitle, dept = '', subTeam = '', role, method, makeTeamLead = false }) => {
    if (!canAddSeats(1)) {
      onToast(`Seat limit reached (${employees.length} / ${workspace.seatLimit}). Upgrade your plan to add more people.`);
      return;
    }
    const cleanDept = dept || '';
    const cleanSub = cleanDept ? subTeam : '';
    const assignLead = Boolean(cleanDept && makeTeamLead);
    const newEmp = {
      id: `M-${String(100 + employees.length)}`,
      name,
      initials: makeInitials(name),
      email,
      jobTitle,
      dept: cleanDept,
      subTeam: cleanSub,
      role,
      devices: 0,
      os: 'iOS',
      city: '—',
      lastActive: 'Invite pending',
      status: 'INVITED',
      inviteExpiresInHours: 48,
      mfa: false,
      hwKey: false,
      tenureMo: 0,
      tone: TONES[employees.length % TONES.length],
    };
    setEmployees((prev) => [newEmp, ...prev]);
    if (cleanDept) {
      setDepartments((prev) =>
        prev.map((d) =>
          d.name === cleanDept
            ? {
                ...d,
                seats: d.seats + 1,
                ...(assignLead
                  ? { manager: name, managerInitials: newEmp.initials, managerId: newEmp.id }
                  : {}),
              }
            : d
        )
      );
    }
    const place = cleanDept ? (cleanSub ? `${cleanDept} / ${cleanSub}` : cleanDept) : 'workspace (no team yet)';
    appendAudit('People', 'cyan', `Added ${name} to ${place}${assignLead ? ' as Team Leader' : ''}`, name, {
      email,
      role,
      dept: cleanDept || null,
      sub_team: cleanSub || null,
      make_team_lead: assignLead,
      method,
    });
    onToast(`Added ${name} to ${place}${assignLead ? ' as Team Leader' : ''} (${method}).`);
  };

  const handleUpdateAssignment = (empId, nextDept, nextSubTeam = '') => {
    const target = employees.find((e) => e.id === empId);
    if (!target) return;
    const prevDept = target.dept || '';
    const cleanNext = nextDept || '';
    const cleanSub = cleanNext ? nextSubTeam : '';
    setEmployees((prev) =>
      prev.map((e) => (e.id === empId ? { ...e, dept: cleanNext, subTeam: cleanSub } : e))
    );
    if (prevDept !== cleanNext) {
      setDepartments((prev) =>
        prev.map((d) => {
          if (prevDept && d.name === prevDept) return { ...d, seats: Math.max(0, d.seats - 1) };
          if (cleanNext && d.name === cleanNext) return { ...d, seats: d.seats + 1 };
          return d;
        })
      );
    }
    const place = cleanNext ? (cleanSub ? `${cleanNext} / ${cleanSub}` : cleanNext) : 'No team yet';
    appendAudit('People', 'indigo', `Updated ${target.name} team to ${place}`, target.name, {
      prev_dept: prevDept || null,
      dept: cleanNext || null,
      sub_team: cleanSub || null,
    });
    onToast(`Updated ${target.name} → ${place}.`);
  };

  const handleBulkCreate = (rows) => {
    if (!canAddSeats(rows.length)) {
      const left = Math.max(0, (workspace.seatLimit || 0) - employees.length);
      onToast(`Only ${left} seat${left === 1 ? '' : 's'} left on your ${workspace.planLabel}. Upgrade to import all ${rows.length} people.`);
      return;
    }
    const added = rows.map((row, idx) => ({
      id: `M-${String(200 + employees.length + idx)}`,
      name: row.name,
      initials: makeInitials(row.name),
      email: row.email,
      jobTitle: row.role === 'DEPT. MGR' ? 'Manager' : 'Employee',
      dept: row.dept,
      subTeam: '',
      role: row.role,
      devices: 0,
      os: idx % 2 === 0 ? 'iOS' : 'Android',
      city: '—',
      lastActive: 'Invite pending',
      status: 'INVITED',
      inviteExpiresInHours: 48,
      mfa: false,
      hwKey: false,
      tenureMo: 0,
      tone: TONES[(employees.length + idx) % TONES.length],
    }));
    setEmployees((prev) => [...added, ...prev]);
    appendAudit('People', 'cyan', `Imported ${added.length} people via CSV`, 'Bulk import', { count: added.length });
    onToast(`Added ${added.length} people (duplicates and external emails skipped).`);
  };

  const handleUpdateRole = (empId, nextRole) => {
    const target = employees.find((e) => e.id === empId);
    if (!target || target.role === 'OWNER') return;
    setEmployees((prev) => prev.map((e) => (e.id === empId ? { ...e, role: nextRole } : e)));
    const label = nextRole === 'ADMIN' ? 'Admin' : nextRole === 'DEPT. MGR' ? 'Manager' : 'Employee';
    appendAudit('People', 'indigo', `Changed ${target.name} role to ${label}`, target.name, { old_role: target.role, new_role: nextRole });
    onToast(`${target.name} is now ${label}.`);
  };

  const handleToggleSuspend = (empId) => {
    const target = employees.find((e) => e.id === empId);
    if (!target || target.role === 'OWNER') return;
    const restoring = target.status === 'SUSPENDED';
    setEmployees((prev) =>
      prev.map((e) =>
        e.id === empId
          ? { ...e, status: restoring ? 'ACTIVE' : 'SUSPENDED', lastActive: restoring ? 'Just now' : 'Suspended' }
          : e
      )
    );
    appendAudit('People', restoring ? 'emerald' : 'amber', `${restoring ? 'Restored' : 'Suspended'} ${target.name}`, target.name);
    onToast(`${target.name} ${restoring ? 'restored' : 'suspended'}.`);
  };

  const handleDisconnectDevices = (empId) => {
    const target = employees.find((e) => e.id === empId);
    if (!target) return;
    setEmployees((prev) => prev.map((e) => (e.id === empId ? { ...e, devices: 0 } : e)));
    appendAudit('Security', 'rose', `Signed out ${target.devices} devices for ${target.name}`, target.name);
    onToast(`Signed out all devices for ${target.name}.`);
  };

  const handleRemoveEmployee = (empId) => {
    const target = employees.find((e) => e.id === empId);
    if (!target || target.role === 'OWNER') return;
    setEmployees((prev) => prev.filter((e) => e.id !== empId));
    setDepartments((prev) =>
      prev.map((d) => {
        const isMember = target.dept && d.name === target.dept;
        const isLeader = d.managerId === target.id || d.manager === target.name;
        if (!isMember && !isLeader) return d;
        return {
          ...d,
          seats: isMember ? Math.max(0, d.seats - 1) : d.seats,
          ...(isLeader ? { manager: 'Unassigned', managerInitials: '—', managerId: null } : {}),
        };
      })
    );
    appendAudit(
      'People',
      'rose',
      `Offboarded ${target.name} (revoked ${target.devices} device${target.devices === 1 ? '' : 's'})`,
      target.name,
      { prev_dept: target.dept || null, devices_revoked: target.devices, group_key_rotation: 'queued' }
    );
    onToast(`Offboarded ${target.name} — access & ${target.devices} device${target.devices === 1 ? '' : 's'} revoked.`);
  };

  const handleAddTeam = ({
    name,
    leaderId,
    newLeader = null,
    subs = [],
    color,
    broadcastEnabled = true,
    moveLeader = false,
    promoteLeader = false,
  }) => {
    const cleanSubs = subs.filter(Boolean);

    if (newLeader) {
      if (!canAddSeats(1)) {
        onToast(`Seat limit reached (${employees.length} / ${workspace.seatLimit}). Upgrade your plan to invite a new leader.`);
        return;
      }
      const createdLeader = {
        id: `M-${String(100 + employees.length)}`,
        name: newLeader.name,
        initials: makeInitials(newLeader.name),
        email: newLeader.email,
        jobTitle: newLeader.role === 'DEPT. MGR' ? 'Team Manager' : 'Team Lead',
        dept: name,
        subTeam: '',
        role: newLeader.role,
        devices: 0,
        os: 'iOS',
        city: '—',
        lastActive: 'Invite pending',
        status: 'INVITED',
        inviteExpiresInHours: 48,
        mfa: false,
        hwKey: false,
        tenureMo: 0,
        tone: TONES[employees.length % TONES.length],
      };
      const newTeam = {
        id: `tm-${Date.now()}`,
        name,
        manager: createdLeader.name,
        managerInitials: createdLeader.initials,
        managerId: createdLeader.id,
        seats: 1,
        devices: 0,
        channels: 0,
        storageGb: 0,
        color: color || TEAM_COLORS[departments.length % TEAM_COLORS.length],
        broadcastEnabled,
        subs: cleanSubs,
      };
      setEmployees((prev) => [createdLeader, ...prev]);
      setDepartments((prev) => [...prev, newTeam]);
      appendAudit('People', 'cyan', `Created team ${name} & invited ${createdLeader.name} as Team Leader`, name, {
        sub_teams: cleanSubs,
        new_leader_email: createdLeader.email,
        new_leader_role: createdLeader.role,
      });
      onToast(`Created team “${name}” and invited ${createdLeader.name} as Team Leader.`);
      return;
    }

    const leader = employees.find((e) => e.id === leaderId) || null;
    const leaderName = leader ? leader.name : 'Unassigned';
    const leaderInitials = leader ? leader.initials : '—';
    const shouldMove = Boolean(leader && moveLeader && leader.dept !== name);
    const shouldPromote = Boolean(leader && promoteLeader && leader.role === 'EMPLOYEE');

    const newTeam = {
      id: `tm-${Date.now()}`,
      name,
      manager: leaderName,
      managerInitials: leaderInitials,
      managerId: leader?.id || null,
      seats: shouldMove ? 1 : 0,
      devices: shouldMove ? leader.devices || 0 : 0,
      channels: 0,
      storageGb: 0,
      color: color || TEAM_COLORS[departments.length % TEAM_COLORS.length],
      broadcastEnabled,
      subs: cleanSubs,
    };

    if (shouldMove || shouldPromote) {
      const oldDept = leader.dept;
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === leader.id
            ? {
                ...e,
                ...(shouldMove ? { dept: name, subTeam: '' } : {}),
                ...(shouldPromote ? { role: 'DEPT. MGR' } : {}),
              }
            : e
        )
      );
      if (shouldMove) {
        setDepartments((prev) => [
          ...prev.map((d) => (oldDept && d.name === oldDept ? { ...d, seats: Math.max(0, d.seats - 1) } : d)),
          newTeam,
        ]);
      } else {
        setDepartments((prev) => [...prev, newTeam]);
      }
    } else {
      setDepartments((prev) => [...prev, newTeam]);
    }

    appendAudit('People', 'cyan', `Created team ${name} (Lead: ${leaderName})`, name, {
      sub_teams: cleanSubs,
      promoted_leader: shouldPromote,
    });
    onToast(
      `Created team “${name}”${leader ? ` led by ${leader.name}` : ''}${shouldPromote ? ' (promoted to Manager)' : ''}.`
    );
  };

  const handleUpdateTeam = (
    deptId,
    { name, leaderId, newLeader = null, subs, color, broadcastEnabled, moveLeader = false, promoteLeader = false }
  ) => {
    const existing = departments.find((d) => d.id === deptId);
    if (!existing) return;

    if (newLeader) {
      if (!canAddSeats(1)) {
        onToast(`Seat limit reached (${employees.length} / ${workspace.seatLimit}). Upgrade your plan to invite a new leader.`);
        return;
      }
      const createdLeader = {
        id: `M-${String(100 + employees.length)}`,
        name: newLeader.name,
        initials: makeInitials(newLeader.name),
        email: newLeader.email,
        jobTitle: newLeader.role === 'DEPT. MGR' ? 'Team Manager' : 'Team Lead',
        dept: name,
        subTeam: '',
        role: newLeader.role,
        devices: 0,
        os: 'iOS',
        city: '—',
        lastActive: 'Invite pending',
        status: 'INVITED',
        inviteExpiresInHours: 48,
        mfa: false,
        hwKey: false,
        tenureMo: 0,
        tone: TONES[employees.length % TONES.length],
      };
      setEmployees((prev) => [
        createdLeader,
        ...prev.map((e) => {
          if (e.dept !== existing.name) return e;
          const nextSub = subs && e.subTeam && !subs.includes(e.subTeam) ? '' : e.subTeam;
          return { ...e, dept: name, subTeam: nextSub };
        }),
      ]);
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === deptId
            ? {
                ...d,
                name,
                manager: createdLeader.name,
                managerInitials: createdLeader.initials,
                managerId: createdLeader.id,
                color: color || d.color,
                broadcastEnabled,
                subs: subs ?? d.subs,
                seats: d.seats + 1,
              }
            : d
        )
      );
      appendAudit('People', 'indigo', `Updated team ${name} & invited ${createdLeader.name} as Team Leader`, name);
      onToast(`Saved “${name}” and invited ${createdLeader.name} as Team Leader.`);
      return;
    }

    const leader = employees.find((e) => e.id === leaderId) || null;
    const leaderName = leader ? leader.name : 'Unassigned';
    const leaderInitials = leader ? leader.initials : '—';
    const shouldMove = Boolean(leader && moveLeader && leader.dept !== existing.name && leader.dept !== name);
    const shouldPromote = Boolean(leader && promoteLeader && leader.role === 'EMPLOYEE');

    setDepartments((prev) =>
      prev.map((d) => {
        if (d.id === deptId) {
          return {
            ...d,
            name,
            manager: leaderName,
            managerInitials: leaderInitials,
            managerId: leader?.id || null,
            color: color || d.color,
            broadcastEnabled,
            subs: subs ?? d.subs,
            seats: shouldMove ? d.seats + 1 : d.seats,
          };
        }
        if (shouldMove && leader.dept && d.name === leader.dept) {
          return { ...d, seats: Math.max(0, d.seats - 1) };
        }
        return d;
      })
    );

    if (existing.name !== name || subs || shouldMove || shouldPromote) {
      setEmployees((prev) =>
        prev.map((e) => {
          let next = e;
          if (existing.name !== name && e.dept === existing.name) {
            next = { ...next, dept: name };
          }
          if (subs && next.dept === name && next.subTeam && !subs.includes(next.subTeam)) {
            next = { ...next, subTeam: '' };
          }
          if (leader && e.id === leader.id) {
            if (shouldMove) next = { ...next, dept: name, subTeam: '' };
            if (shouldPromote) next = { ...next, role: 'DEPT. MGR' };
          }
          return next;
        })
      );
    }

    appendAudit('People', 'indigo', `Updated team ${name} (Lead: ${leaderName})`, name, {
      promoted_leader: shouldPromote,
    });
    onToast(`Saved changes to “${name}”${shouldPromote ? ` (${leader.name} promoted to Manager)` : ''}.`);
  };

  const handleAddSubTeam = (deptId, subName) => {
    const team = departments.find((d) => d.id === deptId);
    if (team?.subs.some((s) => s.toLowerCase() === subName.toLowerCase())) {
      onToast(`Sub-team “${subName}” already exists in ${team.name}.`);
      return;
    }
    setDepartments((prev) =>
      prev.map((d) => (d.id === deptId ? { ...d, subs: [...d.subs, subName] } : d))
    );
    appendAudit('People', 'cyan', `Added sub-team ${subName} under ${team?.name || 'team'}`, subName);
    onToast(`Added sub-team “${subName}”.`);
  };

  const handleRemoveSubTeam = (deptId, subName) => {
    const team = departments.find((d) => d.id === deptId);
    setDepartments((prev) =>
      prev.map((d) => (d.id === deptId ? { ...d, subs: d.subs.filter((s) => s !== subName) } : d))
    );
    if (team) {
      setEmployees((prev) =>
        prev.map((e) => (e.dept === team.name && e.subTeam === subName ? { ...e, subTeam: '' } : e))
      );
      appendAudit('People', 'amber', `Removed sub-team ${subName} from ${team.name}`, subName);
      onToast(`Removed sub-team “${subName}”.`);
    }
  };

  const handleToggleTeamBroadcast = (deptId) => {
    const team = departments.find((d) => d.id === deptId);
    setDepartments((prev) =>
      prev.map((d) => (d.id === deptId ? { ...d, broadcastEnabled: !d.broadcastEnabled } : d))
    );
    if (team) {
      onToast(`Team announcements ${team.broadcastEnabled ? 'paused' : 'enabled'} for ${team.name}.`);
    }
  };

  // Channels & Announcements
  const handlePostAnnouncement = ({ title, body, audience }) => {
    setAnnouncements((prev) => [
      {
        id: `an-${Date.now()}`,
        title,
        body,
        audience,
        author: currentUser?.name || 'Owner',
        time: timeNowLabel(),
      },
      ...prev,
    ]);
    appendAudit('Announcements', 'emerald', `Posted announcement “${title}” to ${audience}`, audience);
    onToast(`Announcement posted to ${audience}.`);
  };

  const handleCreateChannel = ({ name, type, dept }) => {
    setChannels((prev) => [
      {
        id: `ch-${Date.now()}`,
        name,
        type,
        dept,
        members: 1,
        max: employees.length,
        updated: 'Just now',
        active: true,
      },
      ...prev,
    ]);
    appendAudit('Settings', 'cyan', `Created channel ${name}`, name, { type, dept });
    onToast(`Created ${name}.`);
  };

  const handleArchiveChannel = (channelId) => {
    const ch = channels.find((c) => c.id === channelId);
    if (!ch) return;
    const nextActive = !ch.active;
    setChannels((prev) => prev.map((c) => (c.id === channelId ? { ...c, active: nextActive } : c)));
    appendAudit('Settings', 'amber', `${nextActive ? 'Restored' : 'Archived'} channel ${ch.name}`, ch.name);
    onToast(`${ch.name} ${nextActive ? 'restored' : 'archived'}.`);
  };

  const handleRefreshKey = (channelId) => {
    const ch = channels.find((c) => c.id === channelId);
    if (!ch) return;
    setChannels((prev) => prev.map((c) => (c.id === channelId ? { ...c, updated: 'Just now' } : c)));
    appendAudit('Security', 'indigo', `Refreshed security key for ${ch.name}`, ch.name);
    onToast(`Security key refreshed for ${ch.name}.`);
  };

  // Security & Rules
  const handleUpdatePolicies = (patch, summary) => {
    setPolicies((prev) => ({ ...prev, ...patch }));
    if (summary) {
      appendAudit('Settings', 'amber', summary, 'Security & Rules', patch);
      onToast(summary);
    }
  };

  const handleResendInvite = (emp) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === emp.id ? { ...e, inviteExpiresInHours: 48 } : e))
    );
    appendAudit('People', 'cyan', `Resent workspace invite to ${emp.name} (expires in 48h)`, emp.name);
    onToast(`New invite link sent to ${emp.email} (expires in 48 hours).`);
  };

  const handleCancelInvite = (empId) => {
    const target = employees.find((e) => e.id === empId);
    if (!target || target.status !== 'INVITED') return;
    setEmployees((prev) => prev.filter((e) => e.id !== empId));
    setDepartments((prev) =>
      prev.map((d) => {
        const isMember = target.dept && d.name === target.dept;
        const isLeader = d.managerId === target.id || d.manager === target.name;
        if (!isMember && !isLeader) return d;
        return {
          ...d,
          seats: isMember ? Math.max(0, d.seats - 1) : d.seats,
          ...(isLeader ? { manager: 'Unassigned', managerInitials: '—', managerId: null } : {}),
        };
      })
    );
    appendAudit('People', 'amber', `Cancelled pending invite for ${target.name}`, target.name);
    onToast(`Cancelled invite for ${target.name} — link can no longer be used.`);
  };

  const handleDisconnectEndpoint = (endpointId) => {
    const ep = endpoints.find((e) => e.id === endpointId);
    if (!ep) return;
    setEndpoints((prev) => prev.map((e) => (e.id === endpointId ? { ...e, disconnected: true } : e)));
    appendAudit('Security', 'rose', `Disconnected ${ep.device} (${ep.owner})`, ep.owner);
    onToast(`Disconnected ${ep.device}.`);
  };

  const handleVerifyIntegrity = () => {
    appendAudit('Security', 'emerald', 'Verified activity log integrity', 'Audit archive');
    onToast(`All ${auditLogs.length} visible records are intact and unchanged.`);
  };

  // Company Settings (Owner Only)
  const handleUpdateWorkspace = (patch) => {
    setWorkspace((prev) => ({ ...prev, ...patch }));
    appendAudit('Settings', 'amber', `Updated company identity to ${patch.name || workspace.name}`, workspace.name);
    onToast('Company settings saved.');
  };

  const handleSwitchPlan = (plan, cycle) => {
    if (plan.isCustom) return;
    if (plan.seatLimit && employees.length > plan.seatLimit) {
      const over = employees.length - plan.seatLimit;
      onToast(`Cannot downgrade to ${plan.name} (${plan.seatLimit} users) — offboard ${over} more ${over === 1 ? 'person' : 'people'} first.`);
      return;
    }
    const isYearly = cycle === 'yearly';
    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    const label = isYearly ? `$${price.toLocaleString()} / year` : `$${price.toLocaleString()} / month`;
    setWorkspace((prev) => ({
      ...prev,
      planId: plan.id,
      billingCycle: cycle,
      planLabel: `${plan.name} Plan`,
      planPrice: label,
      seatLimit: plan.seatLimit,
      storageQuotaGb: plan.storageQuotaGb,
    }));
    appendAudit('Settings', 'indigo', `Switched subscription to ${plan.name} (${cycle})`, 'Plans & Billing');
    onToast(`Switched to ${plan.name} Plan (${label} · up to ${plan.seatLimit} users).`);
  };

  const handleContactSales = ({ expectedSeats, message }) => {
    appendAudit(
      'Settings',
      'indigo',
      'Requested Enterprise consultation',
      'Enterprise Sales',
      { expected_seats: expectedSeats, has_note: Boolean(message) }
    );
    onToast('Enterprise inquiry recorded (preview). Our team will reach out directly once connected.');
  };

  const handleUpdateProfile = ({ name, jobTitle, phone }) => {
    if (!currentUser) return;
    const initials = makeInitials(name);
    setCurrentUser((prev) => ({ ...prev, name, initials, jobTitle, phone }));
    setEmployees((prev) =>
      prev.map((e) => (e.id === currentUser.id ? { ...e, name, initials, jobTitle, phone } : e))
    );
    setDepartments((prev) =>
      prev.map((d) =>
        d.managerId === currentUser.id || d.manager === currentUser.name
          ? { ...d, manager: name, managerInitials: initials }
          : d
      )
    );
    appendAudit('People', 'indigo', `Updated profile details (${name})`, name);
    onToast('Profile saved.');
  };

  const handleToggleOwnMfa = () => {
    if (!currentUser || currentUser.role === 'OWNER') return;
    const next = !currentUser.mfa;
    setCurrentUser((prev) => ({ ...prev, mfa: next }));
    setEmployees((prev) =>
      prev.map((e) => (e.id === currentUser.id ? { ...e, mfa: next } : e))
    );
    appendAudit('Security', next ? 'emerald' : 'amber', `${next ? 'Enabled' : 'Disabled'} personal MFA`, currentUser.name);
    onToast(`Two-factor login ${next ? 'enabled' : 'disabled'}.`);
  };

  const handleVerifyDns = () => {
    appendAudit('Security', 'emerald', `Re-verified domain ${workspace.domain}`, workspace.domain);
    onToast(`Domain ${workspace.domain} is verified.`);
  };

  const handleInitiateTransfer = (candidate) => {
    appendAudit('Security', 'amber', `Started ownership transfer to ${candidate.name}`, candidate.name);
    onToast(`Ownership transfer request sent to ${candidate.name}.`);
  };

  const handleScheduleDeletion = () => {
    appendAudit('Security', 'rose', `Scheduled workspace deletion for ${workspace.url}`, workspace.name, { grace_days: 14 });
    onToast(`Workspace deletion scheduled (14-day recovery window active).`);
  };

  const renderToastStack = () => (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0E121B] border border-slate-700/80 text-white shadow-2xl text-[12.5px]"
        >
          <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
          <span className="flex-1 leading-snug">{t.message}</span>
          <button
            type="button"
            onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className="text-slate-400 hover:text-white shrink-0"
            aria-label="Dismiss notification"
          >
            <X size={13} />
          </button>
        </div>
      ))}
    </div>
  );

  const handleSplashDone = useCallback(() => setShowSplash(false), [setShowSplash]);

  // Logged out -> Bright Orbixa Auth screen
  if (!currentUser) {
    return (
      <>
        {showSplash && <WebSplash onDone={handleSplashDone} />}
        <AuthPage
          mode={authMode}
          onModeChange={changeAuthMode}
          employees={employees}
          onSignIn={handleSignIn}
          onCompleteOnboarding={handleCompleteOnboarding}
          onToast={onToast}
        />
        {renderToastStack()}
      </>
    );
  }

  // Non-admin member -> Mobile notice screen
  if (currentUser.role !== 'OWNER' && currentUser.role !== 'ADMIN') {
    return (
      <>
        {showSplash && <WebSplash onDone={handleSplashDone} />}
        <MemberPortalPage user={currentUser} workspace={workspace} onSignOut={handleSignOut} />
        {renderToastStack()}
      </>
    );
  }

  const renderPage = () => {
    if (OWNER_IDS.has(activeId) && currentUser.role !== 'OWNER') {
      return (
        <section className="bento p-8 max-w-lg mx-auto mt-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
            <Lock size={22} />
          </div>
          <h2 className="disp text-[21px] text-slate-900" style={{ fontWeight: 700 }}>
            Owner Access Required
          </h2>
          <p className="text-[13px] text-slate-600 leading-relaxed">
            You&apos;re signed in as <strong>{currentUser.name} (Admin)</strong>. Security rules, full activity logs, and company settings are reserved for the Business Owner.
          </p>
          <div className="flex justify-center gap-2 pt-2">
            <button type="button" onClick={() => navigate('overview')} className="btn-ind">
              Back to Overview
            </button>
          </div>
        </section>
      );
    }

    switch (activeId) {
      case 'overview':
        return (
          <OverviewPage
            workspace={workspace}
            currentUser={currentUser}
            employees={employees}
            departments={departments}
            announcements={announcements}
            auditLogs={auditLogs}
            policies={policies}
            endpoints={endpoints}
            onDisconnectEndpoint={handleDisconnectEndpoint}
            onResendInvite={handleResendInvite}
            onNavigate={navigate}
          />
        );
      case 'people':
        return (
          <PeoplePage
            workspace={workspace}
            currentUser={currentUser}
            employees={employees}
            departments={departments}
            initialAction={pendingAction}
            onClearInitialAction={() => setPendingAction(null)}
            onCreateEmployee={handleCreateEmployee}
            onBulkCreate={handleBulkCreate}
            onUpdateRole={handleUpdateRole}
            onUpdateAssignment={handleUpdateAssignment}
            onToggleSuspend={handleToggleSuspend}
            onDisconnectDevices={handleDisconnectDevices}
            onRemoveEmployee={handleRemoveEmployee}
            onAddTeam={handleAddTeam}
            onUpdateTeam={handleUpdateTeam}
            onAddSubTeam={handleAddSubTeam}
            onRemoveSubTeam={handleRemoveSubTeam}
            onToggleTeamBroadcast={handleToggleTeamBroadcast}
            onResendInvite={handleResendInvite}
            onCancelInvite={handleCancelInvite}
            onNavigate={navigate}
            onToast={onToast}
          />
        );
      case 'channels':
        return (
          <ChannelsPage
            channels={channels}
            announcements={announcements}
            departments={departments}
            onPostAnnouncement={handlePostAnnouncement}
            onCreateChannel={handleCreateChannel}
            onArchiveChannel={handleArchiveChannel}
            onRefreshKey={handleRefreshKey}
            onToast={onToast}
          />
        );
      case 'security':
        return (
          <SecurityPage
            workspace={workspace}
            policies={policies}
            endpoints={endpoints}
            onUpdatePolicies={handleUpdatePolicies}
            onDisconnectEndpoint={handleDisconnectEndpoint}
            onToast={onToast}
          />
        );
      case 'activity':
        return (
          <ActivityPage
            auditLogs={auditLogs}
            onVerifyIntegrity={handleVerifyIntegrity}
            onToast={onToast}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            currentUser={currentUser}
            workspace={workspace}
            onUpdateProfile={handleUpdateProfile}
            onToggleOwnMfa={handleToggleOwnMfa}
            onToast={onToast}
          />
        );
      case 'settings':
        return (
          <CompanySettingsPage
            workspace={workspace}
            currentUser={currentUser}
            employees={employees}
            onUpdateWorkspace={handleUpdateWorkspace}
            onSwitchPlan={handleSwitchPlan}
            onContactSales={handleContactSales}
            onVerifyDns={handleVerifyDns}
            onInitiateTransfer={handleInitiateTransfer}
            onScheduleDeletion={handleScheduleDeletion}
            onToast={onToast}
          />
        );
      default:
        return (
          <OverviewPage
            workspace={workspace}
            currentUser={currentUser}
            employees={employees}
            departments={departments}
            announcements={announcements}
            auditLogs={auditLogs}
            policies={policies}
            endpoints={endpoints}
            onDisconnectEndpoint={handleDisconnectEndpoint}
            onResendInvite={handleResendInvite}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <>
      {showSplash && <WebSplash onDone={handleSplashDone} />}
      <Shell
        activeId={activeId}
        onNavigate={navigate}
        onOpenPalette={() => setPaletteOpen(true)}
        workspace={workspace}
        currentUser={currentUser}
        onSignOut={handleSignOut}
      >
        {renderPage()}
      </Shell>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
        employees={employees}
        channels={channels}
        currentUser={currentUser}
      />

      {renderToastStack()}
    </>
  );
}
