import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Copy,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Trash2,
  Upload,
  UserMinus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { INITIAL_CSV_ROWS } from '../data/mockData';

const TEAM_PALETTE = ['#4F46E5', '#0284C7', '#0D9488', '#7C3AED', '#D97706'];

const ROLE_LABELS = {
  OWNER: 'Owner',
  ADMIN: 'Admin',
  'DEPT. MGR': 'Manager',
  EMPLOYEE: 'Employee',
};

const ROLE_PILL = {
  OWNER: 'pill-am',
  ADMIN: 'pill-ind',
  'DEPT. MGR': 'pill-cy',
  EMPLOYEE: 'pill-sl',
};

const STATUS_PILL = {
  ACTIVE: 'pill-em',
  INVITED: 'pill-cy',
  SUSPENDED: 'pill-am',
  REVOKED: 'pill-ro',
};

export default function PeoplePage({
  workspace,
  currentUser,
  employees,
  departments,
  initialAction,
  onClearInitialAction,
  onCreateEmployee,
  onBulkCreate,
  onUpdateRole,
  onUpdateAssignment,
  onToggleSuspend,
  onDisconnectDevices,
  onRemoveEmployee,
  onAddTeam,
  onUpdateTeam,
  onAddSubTeam,
  onRemoveSubTeam,
  onToggleTeamBroadcast,
  onResendInvite,
  onCancelInvite,
  onNavigate,
  onToast,
}) {
  const isOwner = currentUser?.role === 'OWNER';
  const seatLimit = workspace.seatLimit || null;
  const remainingSeats = seatLimit ? Math.max(0, seatLimit - employees.length) : Infinity;
  const isAtSeatLimit = seatLimit !== null && employees.length >= seatLimit;
  const [tab, setTab] = useState('people');
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [selectedEmpId, setSelectedEmpId] = useState(null);

  // Drawers & Modals
  const [showAdd, setShowAdd] = useState(() => Boolean(initialAction?.openAdd));
  const [showCsv, setShowCsv] = useState(false);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState(null);
  const [confirmState, setConfirmState] = useState(null);

  // Add Employee Form (team is optional — can assign later)
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('');
  const [newSubTeam, setNewSubTeam] = useState('');
  const [newRole, setNewRole] = useState('EMPLOYEE');
  const [newMakeLead, setNewMakeLead] = useState(false);
  const [newMethod, setNewMethod] = useState('Send Invite Link');
  const [addError, setAddError] = useState('');

  // Create / Edit Team Pop-up Modal Form
  const [teamName, setTeamName] = useState('');
  const [teamLeaderId, setTeamLeaderId] = useState('');
  const [newLeaderName, setNewLeaderName] = useState('');
  const [newLeaderEmail, setNewLeaderEmail] = useState('');
  const [newLeaderRole, setNewLeaderRole] = useState('DEPT. MGR');
  const [teamColor, setTeamColor] = useState(TEAM_PALETTE[0]);
  const [teamBroadcast, setTeamBroadcast] = useState(true);
  const [teamMoveLeader, setTeamMoveLeader] = useState(true);
  const [teamPromoteLeader, setTeamPromoteLeader] = useState(false);
  const [teamSubDraft, setTeamSubDraft] = useState('');
  const [teamSubs, setTeamSubs] = useState([]);
  const [teamError, setTeamError] = useState('');
  const [subDrafts, setSubDrafts] = useState({});

  useEffect(() => {
    if (initialAction?.openAdd) {
      onClearInitialAction?.();
    }
  }, [initialAction, onClearInitialAction]);

  const visibleEmployees = useMemo(
    () =>
      isOwner
        ? employees
        : employees.filter((e) => e.role !== 'OWNER' && (e.role !== 'ADMIN' || e.id === currentUser?.id)),
    [isOwner, employees, currentUser]
  );

  const filteredEmployees = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleEmployees.filter((e) => {
      if (roleFilter === 'ACTIVE' && e.status !== 'ACTIVE') return false;
      if (roleFilter === 'INVITED' && e.status !== 'INVITED') return false;
      if (roleFilter === 'SUSPENDED' && e.status !== 'SUSPENDED' && e.status !== 'REVOKED') return false;
      if (roleFilter === 'NO_TEAM' && e.dept) return false;
      if (['OWNER', 'ADMIN', 'DEPT. MGR', 'EMPLOYEE'].includes(roleFilter) && e.role !== roleFilter) {
        return false;
      }
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        (e.dept || 'no team yet').toLowerCase().includes(q)
      );
    });
  }, [visibleEmployees, query, roleFilter]);

  const selectedEmp = visibleEmployees.find((e) => e.id === selectedEmpId) || null;
  const selectedEmpDeptObj = selectedEmp?.dept ? departments.find((d) => d.name === selectedEmp.dept) : null;
  const addDeptObj = newDept ? departments.find((d) => d.name === newDept) || null : null;
  const addDeptSubs = addDeptObj?.subs || [];
  const adminsAndOwner = isOwner ? employees.filter((e) => e.role === 'OWNER' || e.role === 'ADMIN') : [];
  const eligibleLeaders = visibleEmployees.filter((e) => e.status === 'ACTIVE' || e.status === 'INVITED');
  const employeeLeaders = eligibleLeaders.filter((e) => e.role === 'EMPLOYEE');
  const managerLeaders = eligibleLeaders.filter((e) => e.role === 'DEPT. MGR');
  const adminLeaders = eligibleLeaders.filter((e) => e.role === 'ADMIN' || e.role === 'OWNER');
  const chosenLeader = eligibleLeaders.find((e) => e.id === teamLeaderId) || null;
  const editingTeamObj = editingTeamId ? departments.find((d) => d.id === editingTeamId) : null;
  const chosenLeaderOutsideTeam = Boolean(
    chosenLeader && (!editingTeamObj || chosenLeader.dept !== editingTeamObj.name)
  );
  const promoCandidates = employees.filter(
    (e) => e.status === 'ACTIVE' && (e.role === 'DEPT. MGR' || e.role === 'EMPLOYEE')
  );
  const validCsvRows = [];

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setAddError('');
    const cleanEmail = newEmail.trim().toLowerCase();
    if (newName.trim().length < 2) return setAddError('Enter full name.');
    if (!cleanEmail.includes('@')) return setAddError('Enter a valid work email.');
    if (employees.some((emp) => emp.email.toLowerCase() === cleanEmail)) {
      return setAddError('This email already belongs to someone in your workspace.');
    }
    onCreateEmployee({
      name: newName.trim(),
      email: cleanEmail,
      jobTitle: newTitle.trim() || ROLE_LABELS[newRole],
      dept: newDept,
      subTeam: newSubTeam,
      role: newRole,
      method: newMethod,
      makeTeamLead: newMakeLead,
    });
    setNewName('');
    setNewEmail('');
    setNewTitle('');
    setNewDept('');
    setNewSubTeam('');
    setNewRole('EMPLOYEE');
    setNewMakeLead(false);
    setShowAdd(false);
  };

  const openCreateTeamModal = () => {
    setEditingTeamId(null);
    setTeamName('');
    setTeamLeaderId('');
    setNewLeaderName('');
    setNewLeaderEmail('');
    setNewLeaderRole('DEPT. MGR');
    setTeamColor(TEAM_PALETTE[departments.length % TEAM_PALETTE.length]);
    setTeamBroadcast(true);
    setTeamMoveLeader(true);
    setTeamPromoteLeader(false);
    setTeamSubDraft('');
    setTeamSubs([]);
    setTeamError('');
    setTeamModalOpen(true);
  };

  const openEditTeamModal = (d) => {
    const matchedLeader =
      employees.find((e) => e.id === d.managerId) ||
      employees.find((e) => e.name === d.manager) ||
      null;
    setEditingTeamId(d.id);
    setTeamName(d.name);
    setTeamLeaderId(matchedLeader?.id || '');
    setNewLeaderName('');
    setNewLeaderEmail('');
    setNewLeaderRole('DEPT. MGR');
    setTeamColor(d.color || TEAM_PALETTE[0]);
    setTeamBroadcast(Boolean(d.broadcastEnabled));
    setTeamMoveLeader(false);
    setTeamPromoteLeader(false);
    setTeamSubDraft('');
    setTeamSubs([...(d.subs || [])]);
    setTeamError('');
    setTeamModalOpen(true);
  };

  const addDraftSubToModal = () => {
    const val = teamSubDraft.trim();
    if (!val) return;
    if (teamSubs.some((s) => s.toLowerCase() === val.toLowerCase())) {
      setTeamSubDraft('');
      return;
    }
    setTeamSubs((prev) => [...prev, val]);
    setTeamSubDraft('');
  };

  const handleSaveTeamModal = (e) => {
    e.preventDefault();
    setTeamError('');
    const cleanName = teamName.trim();
    if (cleanName.length < 2) return setTeamError('Enter a team name.');
    if (
      departments.some(
        (d) => d.id !== editingTeamId && d.name.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      return setTeamError('A team with this name already exists.');
    }

    const pendingSub = teamSubDraft.trim();
    const finalSubs =
      pendingSub && !teamSubs.some((s) => s.toLowerCase() === pendingSub.toLowerCase())
        ? [...teamSubs, pendingSub]
        : teamSubs;

    let newLeaderPayload = null;
    if (teamLeaderId === '__NEW__') {
      if (isAtSeatLimit) {
        return setTeamError(`Seat limit reached (${employees.length} / ${seatLimit}). Upgrade your plan to invite a new leader.`);
      }
      const cleanLeaderName = newLeaderName.trim();
      const cleanLeaderEmail = newLeaderEmail.trim().toLowerCase();
      if (cleanLeaderName.length < 2) return setTeamError('Enter the new leader’s full name.');
      if (!cleanLeaderEmail.includes('@')) return setTeamError('Enter a valid work email for the new leader.');
      if (employees.some((emp) => emp.email.toLowerCase() === cleanLeaderEmail)) {
        return setTeamError('That email already exists — pick them from the dropdown instead.');
      }
      newLeaderPayload = {
        name: cleanLeaderName,
        email: cleanLeaderEmail,
        role: newLeaderRole,
      };
    }

    if (editingTeamId) {
      onUpdateTeam(editingTeamId, {
        name: cleanName,
        leaderId: teamLeaderId && teamLeaderId !== '__NEW__' ? teamLeaderId : null,
        newLeader: newLeaderPayload,
        subs: finalSubs,
        color: teamColor,
        broadcastEnabled: teamBroadcast,
        moveLeader: teamMoveLeader,
        promoteLeader: teamPromoteLeader,
      });
    } else {
      onAddTeam({
        name: cleanName,
        leaderId: teamLeaderId && teamLeaderId !== '__NEW__' ? teamLeaderId : null,
        newLeader: newLeaderPayload,
        subs: finalSubs,
        color: teamColor,
        broadcastEnabled: teamBroadcast,
        moveLeader: teamMoveLeader,
        promoteLeader: teamPromoteLeader,
      });
    }
    setTeamModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Page Header + Primary Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="disp text-[23px] text-slate-900" style={{ fontWeight: 800 }}>
            People &amp; Teams
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Only Owner and Admins can add people — no outsiders can join {workspace.name}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {seatLimit && (
            <span
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold border ${
                isAtSeatLimit
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : remainingSeats <= 5
                  ? 'bg-amber-50 border-amber-200 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              {employees.length} / {seatLimit} seats
            </span>
          )}
          <button type="button" onClick={() => setShowCsv(true)} className="btn-lt !h-9">
            <Upload size={14} /> Import CSV
          </button>
          <button type="button" onClick={() => setShowAdd(true)} className="btn-ind !h-9">
            <UserPlus size={14} /> Add Employee
          </button>
        </div>
      </div>

      {/* Clean Underline Tabs */}
      <div className="border-b border-slate-200 flex items-center gap-6 overflow-x-auto">
        {[
          { id: 'people', label: `All People (${visibleEmployees.length})` },
          { id: 'teams', label: `Teams (${departments.length})` },
          ...(isOwner ? [{ id: 'admins', label: `Admins & Owner (${adminsAndOwner.length})` }] : []),
        ].map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative pb-3 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                on ? 'text-indigo-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {t.label}
              {on && (
                <span className="absolute left-0 right-0 bottom-[-1px] h-[2.5px] rounded-full bg-indigo-600" />
              )}
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: ALL PEOPLE ==================== */}
      {tab === 'people' && (
        <section className="bento overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="field-inp !h-9 !pl-9 !text-[12.5px]"
                placeholder="Search by name, email, or team…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                ['ALL', 'All'],
                ['ACTIVE', 'Active'],
                ['INVITED', 'Pending'],
                ['NO_TEAM', 'No Team'],
                ['SUSPENDED', 'Suspended'],
                ...(isOwner ? [['ADMIN', 'Admins']] : []),
                ['DEPT. MGR', 'Managers'],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRoleFilter(k)}
                  className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all border ${
                    roleFilter === k
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100 text-[11.5px] font-semibold text-slate-500">
                  <th className="py-3 px-4">Person</th>
                  <th className="py-3 px-3">Team</th>
                  <th className="py-3 px-3">Role</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Devices</th>
                  <th className="py-3 px-4 text-right">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[13px]">
                {filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    onClick={() => setSelectedEmpId(emp.id)}
                    className="row-hover cursor-pointer"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                          style={{ background: emp.tone }}
                        >
                          {emp.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 truncate">{emp.name}</div>
                          <div className="text-[11.5px] text-slate-500 truncate">{emp.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      {emp.dept ? (
                        <>
                          <div className="text-slate-800 font-medium">{emp.dept}</div>
                          {emp.subTeam && (
                            <div className="text-[11px] text-slate-500">{emp.subTeam}</div>
                          )}
                        </>
                      ) : (
                        <span className="pill-badge pill-sl !normal-case !font-sans !font-medium">No team yet</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`pill-badge ${ROLE_PILL[emp.role] || 'pill-sl'}`}>
                        {ROLE_LABELS[emp.role] || emp.role}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`pill-badge ${STATUS_PILL[emp.status] || 'pill-sl'}`}>
                        {emp.status === 'INVITED'
                          ? 'Pending'
                          : emp.status.charAt(0) + emp.status.slice(1).toLowerCase()}
                      </span>
                      {emp.status === 'INVITED' && (
                        <div className="text-[10.5px] text-slate-500 mt-0.5">
                          {emp.inviteExpiresInHours > 0 ? `Expires in ${emp.inviteExpiresInHours}h` : 'Expired'}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold text-slate-700">
                          {emp.devices} / 5
                        </span>
                        <span className="hidden sm:flex gap-0.5">
                          {[0, 1, 2, 3, 4].map((slot) => (
                            <span
                              key={slot}
                              className="w-2 h-2 rounded-full"
                              style={{ background: slot < emp.devices ? '#4F46E5' : '#E2E8F0' }}
                            />
                          ))}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right text-[12px] text-slate-500 whitespace-nowrap">
                      {emp.lastActive}
                    </td>
                  </tr>
                ))}
                {filteredEmployees.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[13px] text-slate-500">
                      No matching people found. Click <strong>Add Employee</strong> to add someone new.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ==================== TAB 2: TEAMS ==================== */}
      {tab === 'teams' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12.5px] text-slate-500">
              Create teams, choose a team leader, and manage sub-teams in one place.
            </p>
            <button type="button" onClick={openCreateTeamModal} className="btn-ind !h-9">
              <Plus size={14} /> New Team
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.map((d) => (
              <section key={d.id} className="bento p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-[13px] font-bold shrink-0"
                      style={{ background: d.color }}
                    >
                      {d.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="disp text-[16px] text-slate-900 truncate" style={{ fontWeight: 700 }}>
                        {d.name}
                      </h3>
                      <div className="text-[12px] text-slate-500">
                        Lead:{' '}
                        <strong className={d.manager === 'Unassigned' ? 'text-amber-700' : 'text-slate-800'}>
                          {d.manager || 'Unassigned'}
                        </strong>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 shrink-0">
                    <div className="text-right text-[11.5px] text-slate-500">
                      <strong className="text-slate-900 text-[14px]">{d.seats}</strong> people
                      <div>{d.channels} channels</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEditTeamModal(d)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-indigo-700 hover:border-indigo-200 hover:bg-indigo-50 transition-colors"
                      title={`Edit ${d.name}`}
                      aria-label={`Edit ${d.name}`}
                    >
                      <Pencil size={13} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-2.5 border-y border-slate-100">
                  <span className="text-[12.5px] font-medium text-slate-700">
                    Allow team announcements
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={d.broadcastEnabled}
                    aria-label={`Allow announcements in ${d.name}`}
                    onClick={() => onToggleTeamBroadcast(d.id)}
                    className={`hw-sw ${d.broadcastEnabled ? 'on' : ''}`}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {d.subs.length > 0 ? (
                      d.subs.map((sub) => (
                        <span
                          key={sub}
                          className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700"
                        >
                          {sub}
                          <button
                            type="button"
                            onClick={() => {
                              const affected = employees.filter((e) => e.dept === d.name && e.subTeam === sub).length;
                              setConfirmState({
                                tone: 'amber',
                                title: `Remove sub-team “${sub}”?`,
                                message:
                                  affected > 0
                                    ? `${affected} team member${affected === 1 ? '' : 's'} will stay in ${d.name} with no sub-team assigned.`
                                    : `This removes “${sub}” from ${d.name}. You can re-add it anytime.`,
                                confirmLabel: 'Remove Sub-team',
                                onConfirm: () => onRemoveSubTeam(d.id, sub),
                              });
                            }}
                            className="p-0.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title={`Remove ${sub}`}
                            aria-label={`Remove sub-team ${sub}`}
                          >
                            <X size={11} />
                          </button>
                        </span>
                      ))
                    ) : (
                      <span className="text-[11.5px] text-slate-400">No sub-teams yet</span>
                    )}
                  </div>
                  <div className="flex gap-2 pt-1">
                    <input
                      className="field-inp !h-8 !text-[12px]"
                      placeholder="Add sub-team…"
                      value={subDrafts[d.id] || ''}
                      onChange={(e) => setSubDrafts((p) => ({ ...p, [d.id]: e.target.value }))}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && (subDrafts[d.id] || '').trim()) {
                          e.preventDefault();
                          onAddSubTeam(d.id, subDrafts[d.id].trim());
                          setSubDrafts((p) => ({ ...p, [d.id]: '' }));
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const val = (subDrafts[d.id] || '').trim();
                        if (!val) return;
                        onAddSubTeam(d.id, val);
                        setSubDrafts((p) => ({ ...p, [d.id]: '' }));
                      }}
                      className="btn-lt !h-8 !px-3 !text-[11.5px] shrink-0"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: ADMINS & OWNER (OWNER ONLY) ==================== */}
      {isOwner && tab === 'admins' && (
        <div className="space-y-4">
          <section className="bento overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-[14.5px] font-bold text-slate-900">
                  Owner &amp; Workspace Admins
                </h3>
                <p className="text-[12px] text-slate-500">
                  Admins can manage people and rules, but cannot delete the company or transfer ownership.
                </p>
              </div>
              {!isOwner && <span className="pill-badge pill-am">Only Owner can change Admins</span>}
            </div>
            <div className="divide-y divide-slate-100">
              {adminsAndOwner.map((emp) => {
                const isRowOwner = emp.role === 'OWNER';
                return (
                  <div key={emp.id} className="px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                        style={{ background: emp.tone }}
                      >
                        {emp.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 flex items-center gap-2">
                          {emp.name}
                          <span className={`pill-badge ${isRowOwner ? 'pill-am' : 'pill-ind'}`}>
                            {ROLE_LABELS[emp.role]}
                          </span>
                        </div>
                        <div className="text-[12px] text-slate-500 truncate">
                          {emp.email} · {emp.dept || 'No team yet'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-emerald-700">
                        <ShieldCheck size={14} /> {emp.mfa ? 'MFA on' : 'MFA off'}
                      </span>
                      {isRowOwner ? (
                        <span className="text-[11.5px] text-slate-400">Protected</span>
                      ) : isOwner ? (
                        <button
                          type="button"
                          onClick={() => onUpdateRole(emp.id, 'DEPT. MGR')}
                          className="btn-lt !h-8 !text-[12px] text-rose-700 hover:!bg-rose-50 hover:!border-rose-200"
                        >
                          <UserMinus size={13} /> Remove Admin
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {isOwner && promoCandidates.length > 0 && (
            <section className="bento overflow-hidden">
              <div className="p-4 border-b border-slate-100">
                <h3 className="text-[14px] font-bold text-slate-900">Promote a team member to Admin</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {promoCandidates.slice(0, 5).map((emp) => (
                  <div key={emp.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 row-hover">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[10.5px] font-bold text-white"
                        style={{ background: emp.tone }}
                      >
                        {emp.initials}
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-900">{emp.name}</div>
                        <div className="text-[11.5px] text-slate-500">
                          {emp.dept || 'No team yet'} · {ROLE_LABELS[emp.role]}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpdateRole(emp.id, 'ADMIN')}
                      className="btn-ind !h-8 !text-[12px]"
                    >
                      Make Admin
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ==================== SLIDE-OVER: MEMBER DETAILS ==================== */}
      {selectedEmp && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/35 backdrop-blur-xs" onClick={() => setSelectedEmpId(null)} />
          <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold text-white shrink-0"
                  style={{ background: selectedEmp.tone }}
                >
                  {selectedEmp.initials}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-[16px] text-slate-900 truncate">{selectedEmp.name}</div>
                  <div className="text-[12px] text-slate-500 truncate">{selectedEmp.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEmpId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="grid grid-cols-2 gap-3 text-[12.5px]">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-[10.5px] text-slate-500 font-medium">Team</div>
                  <div className="font-semibold text-slate-900 mt-0.5">{selectedEmp.dept || 'No team yet'}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-[10.5px] text-slate-500 font-medium">Status</div>
                  <div className="mt-0.5">
                    <span className={`pill-badge ${STATUS_PILL[selectedEmp.status] || 'pill-sl'}`}>
                      {selectedEmp.status}
                    </span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-[10.5px] text-slate-500 font-medium">Devices</div>
                  <div className="font-semibold text-slate-900 mt-0.5">{selectedEmp.devices} of 5 used</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-[10.5px] text-slate-500 font-medium">Two-Factor (MFA)</div>
                  <div className="font-semibold text-emerald-700 mt-0.5">
                    {selectedEmp.mfa ? 'Enabled' : 'Pending setup'}
                  </div>
                </div>
              </div>

              {/* Pending Invite Controls (48h expiry, Copy Link, Resend, Cancel) */}
              {selectedEmp.status === 'INVITED' && (
                <div className="p-3.5 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="text-cyan-700 shrink-0" />
                      <div>
                        <div className="text-[12.5px] font-bold text-slate-900">Pending Invite</div>
                        <div className="text-[11px] text-slate-600">
                          {selectedEmp.inviteExpiresInHours > 0
                            ? `Link expires in ${selectedEmp.inviteExpiresInHours} hours · single use only`
                            : 'Invite link expired — resend to issue a new 48h link'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const url = `https://${workspace.url}/join?invite=${selectedEmp.id}`;
                        navigator.clipboard?.writeText(url).catch(() => {});
                        onToast(`Copied invite link for ${selectedEmp.name} (expires in ${selectedEmp.inviteExpiresInHours || 48}h).`);
                      }}
                      className="btn-lt !h-8 !text-[11.5px] bg-white"
                    >
                      <Copy size={12} /> Copy Link
                    </button>
                    <button
                      type="button"
                      onClick={() => onResendInvite(selectedEmp)}
                      className="btn-lt !h-8 !text-[11.5px] bg-white"
                    >
                      <RefreshCw size={12} /> Resend (48h)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmState({
                          tone: 'rose',
                          title: `Cancel invite for ${selectedEmp.name}?`,
                          message: `The invite link sent to ${selectedEmp.email} will stop working immediately.`,
                          confirmLabel: 'Cancel Invite',
                          onConfirm: () => {
                            onCancelInvite(selectedEmp.id);
                            setSelectedEmpId(null);
                          },
                        })
                      }
                      className="h-8 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[11.5px] font-semibold transition-colors"
                    >
                      Cancel Invite
                    </button>
                  </div>
                </div>
              )}

              {/* Change Team & Sub-team */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-slate-700 block">Team</label>
                  <select
                    className="field-inp"
                    value={selectedEmp.dept || ''}
                    onChange={(e) => onUpdateAssignment(selectedEmp.id, e.target.value, '')}
                  >
                    <option value="">No team yet</option>
                    {departments.map((d) => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-slate-700 block">Sub-team</label>
                  <select
                    className="field-inp"
                    value={selectedEmp.subTeam || ''}
                    disabled={!selectedEmpDeptObj || selectedEmpDeptObj.subs.length === 0}
                    onChange={(e) => onUpdateAssignment(selectedEmp.id, selectedEmp.dept, e.target.value)}
                  >
                    <option value="">
                      {!selectedEmp.dept
                        ? 'Pick a team first'
                        : selectedEmpDeptObj?.subs.length
                        ? 'None (General)'
                        : 'No sub-teams yet'}
                    </option>
                    {(selectedEmpDeptObj?.subs || []).map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Change Role */}
              {selectedEmp.role !== 'OWNER' ? (
                <div className="space-y-2">
                  <label className="text-[12px] font-semibold text-slate-700 block">Role</label>
                  <select
                    className="field-inp"
                    value={selectedEmp.role}
                    disabled={!isOwner && selectedEmp.role === 'ADMIN'}
                    onChange={(e) => onUpdateRole(selectedEmp.id, e.target.value)}
                  >
                    <option value="EMPLOYEE">Employee</option>
                    <option value="DEPT. MGR">Department Manager</option>
                    {isOwner && <option value="ADMIN">Workspace Admin</option>}
                  </select>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[12px] text-amber-900">
                  This is the Business Owner account. Transfer ownership inside <strong>Company Settings</strong>.
                </div>
              )}

              {/* Actions */}
              {selectedEmp.role !== 'OWNER' && (
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={selectedEmp.devices === 0}
                    onClick={() =>
                      setConfirmState({
                        tone: 'amber',
                        title: `Sign out all devices for ${selectedEmp.name}?`,
                        message: `This immediately signs ${selectedEmp.name} out of ${selectedEmp.devices} linked device${selectedEmp.devices === 1 ? '' : 's'}. They will need to sign in again.`,
                        confirmLabel: 'Sign Out Devices',
                        onConfirm: () => onDisconnectDevices(selectedEmp.id),
                      })
                    }
                    className="btn-lt w-full !h-10"
                  >
                    <Smartphone size={14} /> Sign Out All Devices ({selectedEmp.devices})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const restoring = selectedEmp.status === 'SUSPENDED';
                      setConfirmState({
                        tone: restoring ? 'indigo' : 'amber',
                        title: restoring
                          ? `Restore access for ${selectedEmp.name}?`
                          : `Suspend ${selectedEmp.name}?`,
                        message: restoring
                          ? `${selectedEmp.name} will be able to sign in again on approved devices.`
                          : `${selectedEmp.name} will be temporarily blocked from signing in until restored.`,
                        confirmLabel: restoring ? 'Restore Access' : 'Suspend Account',
                        onConfirm: () => onToggleSuspend(selectedEmp.id),
                      });
                    }}
                    className="btn-lt w-full !h-10"
                  >
                    {selectedEmp.status === 'SUSPENDED' ? 'Restore Access' : 'Suspend Account'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({
                        tone: 'rose',
                        title: `Offboard ${selectedEmp.name}?`,
                        bullets: [
                          'Disables login and removes them from the workspace immediately.',
                          `Signs out all ${selectedEmp.devices} linked device${selectedEmp.devices === 1 ? '' : 's'}.`,
                          selectedEmp.dept
                            ? `Removes them from ${selectedEmp.dept}${selectedEmp.subTeam ? ` / ${selectedEmp.subTeam}` : ''} and updates team counts.`
                            : 'Updates workspace roster immediately.',
                          'Marks team leader as Unassigned if they currently lead a team.',
                        ],
                        confirmLabel: 'Confirm Offboard',
                        onConfirm: () => {
                          onRemoveEmployee(selectedEmp.id);
                          setSelectedEmpId(null);
                        },
                      })
                    }
                    className="btn-rose w-full !h-10"
                  >
                    <Trash2 size={14} /> Offboard Employee
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SLIDE-OVER: ADD EMPLOYEE ==================== */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/35 backdrop-blur-xs" onClick={() => setShowAdd(false)} />
          <form onSubmit={handleAddSubmit} className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="disp text-[18px] text-slate-900" style={{ fontWeight: 700 }}>
                  Add Employee
                </h3>
                <p className="text-[12px] text-slate-500">They will sign in with the email you add.</p>
              </div>
              <button type="button" onClick={() => setShowAdd(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {isAtSeatLimit && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[12px] text-amber-950 space-y-2">
                  <div className="font-bold">
                    Plan limit reached ({employees.length} / {seatLimit} users)
                  </div>
                  <p className="text-amber-900/90 leading-relaxed">
                    {isOwner
                      ? `Upgrade your ${workspace.planLabel} in Company Settings to add more team members.`
                      : `Ask your Business Owner to upgrade the ${workspace.planLabel} to add more people.`}
                  </p>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowAdd(false);
                        onNavigate?.('settings');
                      }}
                      className="h-8 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11.5px] font-semibold transition-colors"
                    >
                      Upgrade Plan →
                    </button>
                  )}
                </div>
              )}
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Full Name</label>
                <input className="field-inp" placeholder="Full name" value={newName} onChange={(e) => setNewName(e.target.value)} />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Work Email</label>
                <input type="email" className="field-inp" placeholder={`name@${workspace.domain}`} value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Job Title</label>
                <input className="field-inp" placeholder="e.g. Product Engineer" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1">
                    Team <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <select
                    className="field-inp"
                    value={newDept}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewDept(val);
                      setNewSubTeam('');
                      if (!val) setNewMakeLead(false);
                    }}
                  >
                    <option value="">No team yet (assign later)</option>
                    {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-slate-700 block mb-1">
                    Sub-team <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <select
                    className="field-inp"
                    value={newSubTeam}
                    disabled={!newDept || addDeptSubs.length === 0}
                    onChange={(e) => setNewSubTeam(e.target.value)}
                  >
                    <option value="">
                      {!newDept
                        ? 'Pick a team first'
                        : addDeptSubs.length > 0
                        ? 'None (General team)'
                        : 'No sub-teams yet'}
                    </option>
                    {addDeptSubs.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1">Role</label>
                <select className="field-inp" value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                  <option value="EMPLOYEE">Employee</option>
                  <option value="DEPT. MGR">Manager</option>
                  {isOwner && <option value="ADMIN">Admin</option>}
                </select>
                {addDeptObj && (
                  <label className="mt-2.5 flex items-start gap-2 p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-[12px] text-indigo-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newMakeLead}
                      onChange={(e) => setNewMakeLead(e.target.checked)}
                      className="accent-indigo-600 mt-0.5 shrink-0"
                    />
                    <span>
                      Make this person the <strong>Team Leader of {addDeptObj.name}</strong>
                      {addDeptObj.manager && addDeptObj.manager !== 'Unassigned' && (
                        <span className="text-slate-500"> (replaces {addDeptObj.manager})</span>
                      )}
                    </span>
                  </label>
                )}
              </div>
              <div>
                <label className="text-[12px] font-semibold text-slate-700 block mb-1.5">First Sign-In Method</label>
                <div className="space-y-2">
                  {['Send Invite Link', 'Temporary Password', 'Company SSO Only'].map((m) => (
                    <label
                      key={m}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-[12.5px] font-medium ${
                        newMethod === m ? 'border-indigo-500 bg-indigo-50/50 text-indigo-900' : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      <input type="radio" checked={newMethod === m} onChange={() => setNewMethod(m)} className="accent-indigo-600" />
                      {m}
                    </label>
                  ))}
                </div>
              </div>
              {addError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[12px] text-rose-800 font-medium">
                  {addError}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 flex gap-2">
              <button type="button" onClick={() => setShowAdd(false)} className="btn-lt flex-1 !h-10">Cancel</button>
              <button type="submit" disabled={isAtSeatLimit} className="btn-ind flex-1 !h-10 disabled:opacity-50 disabled:cursor-not-allowed">
                Add to Workspace
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== SLIDE-OVER: IMPORT CSV ==================== */}
      {showCsv && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/35 backdrop-blur-xs" onClick={() => setShowCsv(false)} />
          <div className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="disp text-[18px] text-slate-900" style={{ fontWeight: 700 }}>
                  Import People via CSV
                </h3>
                <p className="text-[12px] text-slate-500">
                  Duplicates and external email addresses are skipped automatically.
                </p>
              </div>
              <button type="button" onClick={() => setShowCsv(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <button
                type="button"
                onClick={() => onToast(`CSV import requires a backend parser — no sample rows loaded.`)}
                className="w-full p-5 rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-300 bg-slate-50/60 text-center space-y-1 transition-colors"
              >
                <Upload size={20} className="mx-auto text-indigo-600" />
                <div className="text-[13px] font-semibold text-slate-800">Drop CSV file or click to validate</div>
                <div className="text-[11.5px] text-slate-500">No CSV file loaded yet</div>
              </button>

              {INITIAL_CSV_ROWS.length === 0 ? (
                <div className="p-6 text-center text-[12px] text-slate-500 border border-slate-200 rounded-xl">
                  No employees queued for import.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                  {INITIAL_CSV_ROWS.map((r) => (
                    <div key={r.email} className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">{r.name}</div>
                        <div className="text-[11px] text-slate-500 truncate">{r.email} · {r.dept}</div>
                      </div>
                      <span className={`pill-badge shrink-0 ${r.status === 'VALID' ? 'pill-em' : r.status === 'DUPLICATE' ? 'pill-am' : 'pill-ro'}`}>
                        {r.status === 'VALID' ? 'Ready' : r.status === 'DUPLICATE' ? 'Already added' : 'Blocked domain'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 flex flex-col gap-2">
              {seatLimit !== null && validCsvRows.length > remainingSeats && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11.5px] text-amber-900">
                  Only <strong>{remainingSeats}</strong> seat{remainingSeats === 1 ? '' : 's'} left on your {workspace.planLabel} — upgrade to import all {validCsvRows.length} people.
                </div>
              )}
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowCsv(false)} className="btn-lt flex-1 !h-10">Cancel</button>
                <button
                  type="button"
                  disabled={validCsvRows.length === 0 || (seatLimit !== null && validCsvRows.length > remainingSeats)}
                  onClick={() => {
                    onBulkCreate(validCsvRows);
                    setShowCsv(false);
                  }}
                  className="btn-ind flex-1 !h-10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 size={14} /> Add {validCsvRows.length} People
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* ==================== POP-UP MODAL: CREATE / EDIT TEAM ==================== */}
      {teamModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[4px]"
          onClick={() => setTeamModalOpen(false)}
        >
          <form
            role="dialog"
            aria-labelledby="team-modal-title"
            onSubmit={handleSaveTeamModal}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[20px] bg-white border border-[#E6E9F4] shadow-[0_24px_60px_-16px_rgba(15,23,42,0.35)] overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ background: teamColor }}
                >
                  <Users size={18} />
                </div>
                <div>
                  <h3 id="team-modal-title" className="disp text-[19px] text-slate-900" style={{ fontWeight: 800 }}>
                    {editingTeamId ? 'Edit Team' : 'Create New Team'}
                  </h3>
                  <p className="text-[12px] text-slate-500">
                    Choose a name, pick who leads it, and optionally add sub-teams.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTeamModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={17} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="team-name-inp" className="text-[12px] font-semibold text-slate-800 block mb-1.5">
                  Team Name
                </label>
                <input
                  id="team-name-inp"
                  autoFocus
                  className="field-inp"
                  placeholder="e.g. Marketing, Sales, Finance"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="team-leader-sel" className="text-[12px] font-semibold text-slate-800">
                    Team Leader
                  </label>
                  <span className="text-[11px] text-slate-500">
                    {isOwner ? 'Any employee, manager, or admin' : 'Any employee or manager'}
                  </span>
                </div>
                <select
                  id="team-leader-sel"
                  className="field-inp"
                  value={teamLeaderId}
                  onChange={(e) => {
                    setTeamLeaderId(e.target.value);
                    setTeamPromoteLeader(false);
                  }}
                >
                  <option value="">No leader yet (assign later)</option>
                  <option value="__NEW__">+ Invite a new person as Team Leader…</option>
                  {employeeLeaders.length > 0 && (
                    <optgroup label="Employees">
                      {employeeLeaders.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} — {emp.jobTitle || 'Employee'} ({emp.dept || 'No team yet'})
                        </option>
                      ))}
                    </optgroup>
                  )}
                  {managerLeaders.length > 0 && (
                    <optgroup label="Managers">
                      {managerLeaders.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} — Manager ({emp.dept || 'No team yet'})
                        </option>
                      ))}
                    </optgroup>
                  )}
                  {adminLeaders.length > 0 && (
                    <optgroup label={isOwner ? 'Admins & Owner' : 'You'}>
                      {adminLeaders.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} — {emp.id === currentUser?.id && !isOwner ? 'You' : ROLE_LABELS[emp.role]} ({emp.dept || 'No team yet'})
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>
                {teamLeaderId === '__NEW__' && (
                  <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="text-[11.5px] font-semibold text-slate-700">
                      New Team Leader details (added &amp; invited automatically)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        className="field-inp !h-9 !text-[12.5px] bg-white"
                        placeholder="Full name"
                        value={newLeaderName}
                        onChange={(e) => setNewLeaderName(e.target.value)}
                      />
                      <input
                        type="email"
                        className="field-inp !h-9 !text-[12.5px] bg-white"
                        placeholder={`leader@${workspace.domain}`}
                        value={newLeaderEmail}
                        onChange={(e) => setNewLeaderEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">Starting Role</label>
                      <select
                        className="field-inp !h-9 !text-[12.5px] bg-white"
                        value={newLeaderRole}
                        onChange={(e) => setNewLeaderRole(e.target.value)}
                      >
                        <option value="DEPT. MGR">Manager</option>
                        <option value="EMPLOYEE">Employee (Team Lead)</option>
                      </select>
                    </div>
                  </div>
                )}
                {chosenLeader && (
                  <div className="mt-2 space-y-1.5">
                    {chosenLeaderOutsideTeam && (
                      <label className="flex items-center gap-2 text-[12px] text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={teamMoveLeader}
                          onChange={(e) => setTeamMoveLeader(e.target.checked)}
                          className="accent-indigo-600"
                        />
                        Also move <strong className="text-slate-800">{chosenLeader.name}</strong> into this team
                      </label>
                    )}
                    {chosenLeader.role === 'EMPLOYEE' && (
                      <label className="flex items-center gap-2 text-[12px] text-indigo-800 bg-indigo-50/70 border border-indigo-100 rounded-lg px-2.5 py-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={teamPromoteLeader}
                          onChange={(e) => setTeamPromoteLeader(e.target.checked)}
                          className="accent-indigo-600"
                        />
                        <span>
                          Promote <strong>{chosenLeader.name}</strong> to Manager role{' '}
                          <span className="text-slate-500">(optional — they can lead as an Employee too)</span>
                        </span>
                      </label>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-slate-800 block mb-1.5">
                  Sub-teams <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    className="field-inp !h-9 !text-[12.5px]"
                    placeholder="e.g. Brand, Paid Ads, Content"
                    value={teamSubDraft}
                    onChange={(e) => setTeamSubDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addDraftSubToModal();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addDraftSubToModal}
                    className="btn-lt !h-9 !px-3.5 shrink-0"
                  >
                    Add
                  </button>
                </div>
                {teamSubs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {teamSubs.map((sub) => (
                      <span
                        key={sub}
                        className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-[11.5px] font-medium text-indigo-800"
                      >
                        {sub}
                        <button
                          type="button"
                          onClick={() => setTeamSubs((prev) => prev.filter((s) => s !== sub))}
                          className="p-0.5 rounded-full text-indigo-400 hover:text-rose-600 hover:bg-rose-50"
                          aria-label={`Remove ${sub}`}
                        >
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div>
                  <span className="text-[12px] font-semibold text-slate-800 block mb-1.5">Team Color</span>
                  <div className="flex items-center gap-2">
                    {TEAM_PALETTE.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setTeamColor(c)}
                        className={`w-6 h-6 rounded-full transition-transform ${
                          teamColor === c ? 'scale-110 ring-2 ring-offset-2 ring-slate-400' : 'opacity-75 hover:opacity-100'
                        }`}
                        style={{ background: c }}
                        aria-label={`Pick color ${c}`}
                      />
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-2.5 text-[12.5px] font-medium text-slate-700 cursor-pointer pt-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={teamBroadcast}
                    onClick={() => setTeamBroadcast((v) => !v)}
                    className={`hw-sw ${teamBroadcast ? 'on' : ''}`}
                  />
                  Allow announcements
                </label>
              </div>

              {teamError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[12px] text-rose-800 font-medium">
                  {teamError}
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <button type="button" onClick={() => setTeamModalOpen(false)} className="btn-lt !h-9">
                Cancel
              </button>
              <button type="submit" className="btn-ind !h-9 !px-5">
                {editingTeamId ? 'Save Changes' : 'Create Team'}
              </button>
            </div>
          </form>
        </div>
      )}
      {/* ==================== CONFIRMATION MODAL (DESTRUCTIVE & OFFBOARD ACTIONS) ==================== */}
      {confirmState && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[3px]"
          onClick={() => setConfirmState(null)}
        >
          <div
            role="alertdialog"
            aria-labelledby="confirm-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  confirmState.tone === 'rose'
                    ? 'bg-rose-50 text-rose-600'
                    : confirmState.tone === 'indigo'
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                <AlertTriangle size={19} />
              </div>
              <div className="min-w-0">
                <h3 id="confirm-modal-title" className="disp text-[17px] text-slate-900" style={{ fontWeight: 800 }}>
                  {confirmState.title}
                </h3>
                {confirmState.message && (
                  <p className="text-[12.5px] text-slate-600 mt-1 leading-relaxed">{confirmState.message}</p>
                )}
              </div>
            </div>

            {confirmState.bullets && (
              <ul className="space-y-1.5 px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-100 text-[12px] text-slate-700">
                {confirmState.bullets.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button type="button" onClick={() => setConfirmState(null)} className="btn-lt !h-9">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmState.onConfirm?.();
                  setConfirmState(null);
                }}
                className={
                  confirmState.tone === 'rose'
                    ? 'btn-rose !h-9 !px-4'
                    : confirmState.tone === 'indigo'
                    ? 'btn-ind !h-9 !px-4'
                    : 'h-9 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-[12.5px] font-semibold transition-colors'
                }
              >
                {confirmState.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
