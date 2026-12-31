import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import {
  ActivityItem,
  ChannelItem,
  ChatMessage,
  Conversation,
  DEMO_USERS,
  DeptInvite,
  DeptSubTeam,
  INITIAL_ACTIVITY,
  INITIAL_CHANNELS,
  INITIAL_CONVERSATIONS,
  INITIAL_DEPT_INVITES,
  INITIAL_DEPT_SUBTEAMS,
  INITIAL_DEVICES,
  INITIAL_TASKS,
  LinkedDevice,
  MobileUser,
  PEOPLE,
  TaskItem,
  UserRole,
  WORKSPACE,
} from '@/data/mock-data';

interface OrbixaContextValue {
  workspace: typeof WORKSPACE;
  user: MobileUser | null;
  isLocked: boolean;
  hasSeenSplash: boolean;
  workspaceSlug: string;
  people: MobileUser[];
  conversations: Conversation[];
  channels: ChannelItem[];
  activity: ActivityItem[];
  tasks: TaskItem[];
  devices: LinkedDevice[];
  deptSubTeams: DeptSubTeam[];
  deptInvites: DeptInvite[];
  biometricEnabled: boolean;
  screenshotShield: boolean;
  stripExif: boolean;
  quietHours: boolean;
  pushPreviewHidden: boolean;
  toastMessage: string | null;

  setWorkspaceSlug: (slug: string) => void;
  markSplashSeen: () => void;
  unlockApp: () => void;
  lockApp: () => void;
  signInAsRole: (role: UserRole, emailOverride?: string) => void;
  updateProfile: (patch: { name: string; phone: string; city: string }) => void;
  signOut: () => void;

  sendDirectMessage: (convId: string, text: string) => void;
  sendChannelMessage: (channelId: string, text: string, type?: 'text' | 'broadcast') => void;
  votePoll: (channelId: string, messageId: string, optionId: string) => void;
  createPoll: (channelId: string, question: string, options: string[]) => void;
  addThreadReply: (messageId: string, text: string) => void;
  createChannel: (name: string, type: 'PRIVATE' | 'TEAM' | 'BROADCAST', dept: string) => void;

  markActivityRead: (id: string) => void;
  markAllActivityRead: () => void;
  updateTaskStatus: (id: string, status: 'APPROVED' | 'DECLINED') => void;
  removeDevice: (id: string) => void;
  linkDemoDevice: (label: string) => void;
  markPeerVerified: (peerId: string) => void;

  addDeptInvite: (name: string, email: string, subTeam: string, role: 'EMPLOYEE' | 'DEPT_MGR') => void;
  resendDeptInvite: (id: string) => void;
  revokeDeptInvite: (id: string) => void;
  addDeptSubTeam: (name: string) => void;

  toggleSetting: (key: 'biometricEnabled' | 'screenshotShield' | 'stripExif' | 'quietHours' | 'pushPreviewHidden') => void;
  showToast: (msg: string) => void;
}

const OrbixaContext = createContext<OrbixaContextValue | null>(null);

export function OrbixaProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MobileUser | null>(null);
  const [isLocked, setIsLocked] = useState(true);
  const [hasSeenSplash, setHasSeenSplash] = useState(false);
  const [workspaceSlug, setWorkspaceSlug] = useState(WORKSPACE.url);
  const [people, setPeople] = useState<MobileUser[]>(PEOPLE);
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [channels, setChannels] = useState<ChannelItem[]>(INITIAL_CHANNELS);
  const [activity, setActivity] = useState<ActivityItem[]>(INITIAL_ACTIVITY);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [devices, setDevices] = useState<LinkedDevice[]>(INITIAL_DEVICES);
  const [deptSubTeams, setDeptSubTeams] = useState<DeptSubTeam[]>(INITIAL_DEPT_SUBTEAMS);
  const [deptInvites, setDeptInvites] = useState<DeptInvite[]>(INITIAL_DEPT_INVITES);

  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [screenshotShield, setScreenshotShield] = useState(true);
  const [stripExif, setStripExif] = useState(true);
  const [quietHours, setQuietHours] = useState(true);
  const [pushPreviewHidden, setPushPreviewHidden] = useState(true);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastMessage(null), 2800);
  }, []);

  const markSplashSeen = useCallback(() => {
    setHasSeenSplash(true);
  }, []);

  const unlockApp = useCallback(() => {
    setIsLocked(false);
  }, []);

  const lockApp = useCallback(() => {
    setIsLocked(true);
  }, []);

  const signInAsRole = useCallback(
    (role: UserRole, emailOverride?: string) => {
      const base = DEMO_USERS[role];
      setUser(emailOverride ? { ...base, email: emailOverride } : base);
      setIsLocked(false);
      showToast(`Signed in as ${base.name} (${role === 'DEPT_MGR' ? 'Manager' : 'Employee'})`);
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    setUser(null);
    setIsLocked(true);
    showToast('Signed out from this device.');
  }, [showToast]);

  const timeNow = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const sendDirectMessage = useCallback(
    (convId: string, text: string) => {
      const clean = text.trim();
      if (!clean) return;
      const t = timeNow();
      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        senderId: 'me',
        senderName: `${user?.name?.toUpperCase() || 'YOU'} (YOU)`,
        type: 'text',
        text: clean,
        time: t,
        isMe: true,
        status: 'READ',
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? { ...c, preview: clean, time: t, unread: 0, messages: [...c.messages, newMsg] }
            : c
        )
      );
    },
    [user]
  );

  const sendChannelMessage = useCallback(
    (channelId: string, text: string, type: 'text' | 'broadcast' = 'text') => {
      const clean = text.trim();
      if (!clean) return;
      const t = timeNow();
      const newMsg: ChatMessage = {
        id: `cm-${Date.now()}`,
        senderId: 'me',
        senderName: user?.name?.toUpperCase() || 'YOU',
        type,
        dispatchNo: type === 'broadcast' ? `DISPATCH 0${43 + Math.floor(Math.random() * 9)}` : undefined,
        text: clean,
        time: t,
        isMe: true,
        status: 'READ',
      };
      setChannels((prev) =>
        prev.map((ch) =>
          ch.id === channelId
            ? {
                ...ch,
                lastTime: t,
                unread: false,
                ...(type === 'broadcast'
                  ? { dispatchTitle: clean.slice(0, 48), dispatchAuthor: user?.name || 'Manager' }
                  : {}),
                messages: [...ch.messages, newMsg],
              }
            : ch
        )
      );
      if (type === 'broadcast') {
        showToast('Broadcast dispatched (preview only).');
      }
    },
    [user, showToast]
  );

  const votePoll = useCallback((channelId: string, messageId: string, optionId: string) => {
    setChannels((prev) =>
      prev.map((ch) => {
        if (ch.id !== channelId) return ch;
        return {
          ...ch,
          messages: ch.messages.map((m) => {
            if (m.id !== messageId || !m.pollOptions) return m;
            const prevVote = m.votedOptionId;
            return {
              ...m,
              votedOptionId: optionId,
              pollOptions: m.pollOptions.map((o) => ({
                ...o,
                votes:
                  o.id === optionId && prevVote !== optionId
                    ? o.votes + 1
                    : o.id === prevVote && prevVote !== optionId
                    ? Math.max(0, o.votes - 1)
                    : o.votes,
              })),
            };
          }),
        };
      })
    );
  }, []);

  const createPoll = useCallback(
    (channelId: string, question: string, options: string[]) => {
      const cleanOpts = options.map((o) => o.trim()).filter(Boolean);
      if (!question.trim() || cleanOpts.length < 2) return;
      const newPoll: ChatMessage = {
        id: `poll-${Date.now()}`,
        senderId: 'me',
        senderName: user?.name?.toUpperCase() || 'YOU',
        type: 'poll',
        pollQuestion: question.trim(),
        pollOptions: cleanOpts.map((label, i) => ({ id: `po-${i}`, label, votes: 0 })),
        time: timeNow(),
        isMe: true,
      };
      setChannels((prev) =>
        prev.map((ch) => (ch.id === channelId ? { ...ch, messages: [...ch.messages, newPoll] } : ch))
      );
      showToast('Encrypted poll posted.');
    },
    [user, showToast]
  );

  const addThreadReply = useCallback(
    (messageId: string, text: string) => {
      const clean = text.trim();
      if (!clean) return;
      const reply = { id: `rep-${Date.now()}`, senderName: 'You', text: clean, time: timeNow() };
      setConversations((prev) =>
        prev.map((c) => ({
          ...c,
          messages: c.messages.map((m) =>
            m.id === messageId
              ? { ...m, replyCount: (m.replyCount || 0) + 1, replies: [...(m.replies || []), reply] }
              : m
          ),
        }))
      );
    },
    []
  );

  const createChannel = useCallback(
    (name: string, type: 'PRIVATE' | 'TEAM' | 'BROADCAST', dept: string) => {
      const slug = name.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/^-+|-+$/g, '');
      if (!slug) return;
      const next: ChannelItem = {
        id: `ch-${Date.now()}`,
        index: String(channels.length).padStart(2, '0'),
        name: `#${slug}`,
        type,
        dept,
        members: 1,
        verifiedCount: 1,
        lastTime: 'NOW',
        epoch: 1,
        meter: 1,
        messages: [
          {
            id: `init-${Date.now()}`,
            senderId: 'sys',
            senderName: 'SYSTEM',
            type: 'text',
            text: `Channel #${slug} created with end-to-end encryption.`,
            time: timeNow(),
            isMe: false,
          },
        ],
      };
      setChannels((prev) => [...prev, next]);
      showToast(`Created #${slug}.`);
    },
    [channels.length, showToast]
  );

  const markActivityRead = useCallback((id: string) => {
    setActivity((prev) => prev.map((a) => (a.id === id ? { ...a, unread: false } : a)));
  }, []);

  const markAllActivityRead = useCallback(() => {
    setActivity((prev) => prev.map((a) => ({ ...a, unread: false })));
    showToast('All activity marked as read.');
  }, [showToast]);

  const updateTaskStatus = useCallback(
    (id: string, status: 'APPROVED' | 'DECLINED') => {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
      showToast(`Task ${status === 'APPROVED' ? 'approved' : 'declined'}.`);
    },
    [showToast]
  );

  const removeDevice = useCallback(
    (id: string) => {
      setDevices((prev) => prev.filter((d) => d.id !== id));
      showToast('Device unlinked & session revoked.');
    },
    [showToast]
  );

  const linkDemoDevice = useCallback(
    (label: string) => {
      if (devices.length >= 5) {
        showToast('Maximum of 5 devices reached.');
        return;
      }
      setDevices((prev) => [
        ...prev,
        {
          id: `dev-${Date.now()}`,
          name: label || 'iPad Air',
          platform: 'iPadOS',
          location: user?.city || 'Zurich, CH',
          lastActive: 'Just linked',
          keyId: `#D-${Math.floor(1000 + Math.random() * 8999)}`,
          current: false,
          trusted: true,
        },
      ]);
      showToast(`Linked ${label || 'iPad Air'} (preview).`);
    },
    [devices.length, user, showToast]
  );

  const markPeerVerified = useCallback(
    (peerId: string) => {
      setPeople((prev) => prev.map((p) => (p.id === peerId ? { ...p, verified: true } : p)));
      setConversations((prev) => prev.map((c) => (c.peerId === peerId ? { ...c, verified: true } : c)));
      showToast('Safety number verified.');
    },
    [showToast]
  );

  const addDeptInvite = useCallback(
    (name: string, email: string, subTeam: string, role: 'EMPLOYEE' | 'DEPT_MGR') => {
      setDeptInvites((prev) => [
        { id: `inv-${Date.now()}`, name, email, subTeam, expiresInHours: 48, role },
        ...prev,
      ]);
      showToast(`Invite request queued for ${name} (48h TTL).`);
    },
    [showToast]
  );

  const resendDeptInvite = useCallback(
    (id: string) => {
      setDeptInvites((prev) => prev.map((inv) => (inv.id === id ? { ...inv, expiresInHours: 48 } : inv)));
      showToast('Invite link refreshed (48h remaining).');
    },
    [showToast]
  );

  const revokeDeptInvite = useCallback(
    (id: string) => {
      setDeptInvites((prev) => prev.filter((inv) => inv.id !== id));
      showToast('Pending invite revoked.');
    },
    [showToast]
  );

  const addDeptSubTeam = useCallback(
    (name: string) => {
      const clean = name.trim();
      if (!clean) return;
      setDeptSubTeams((prev) => [
        ...prev,
        {
          id: `st-${Date.now()}`,
          code: clean.toUpperCase().slice(0, 8),
          name: clean,
          seats: 0,
          online: 0,
          lead: 'Unassigned',
          top: 90,
          left: 20,
        },
      ]);
      showToast(`Added sub-team ${clean}.`);
    },
    [showToast]
  );

  const updateProfile = useCallback(
    ({ name, phone, city }: { name: string; phone: string; city: string }) => {
      const cleanName = name.trim();
      const parts = cleanName.split(/\s+/).filter(Boolean);
      const initials =
        parts.length >= 2
          ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
          : (parts[0]?.slice(0, 2) || 'ME').toUpperCase();
      setUser((prev) =>
        prev
          ? {
              ...prev,
              name: cleanName,
              firstName: parts[0] || prev.firstName,
              initials,
              phone: phone.trim(),
              city: city.trim() || prev.city,
            }
          : prev
      );
      showToast('Profile details saved.');
    },
    [showToast]
  );

  const toggleSetting = useCallback(
    (key: 'biometricEnabled' | 'screenshotShield' | 'stripExif' | 'quietHours' | 'pushPreviewHidden') => {
      if (key === 'biometricEnabled') setBiometricEnabled((v) => !v);
      if (key === 'screenshotShield') setScreenshotShield((v) => !v);
      if (key === 'stripExif') setStripExif((v) => !v);
      if (key === 'quietHours') setQuietHours((v) => !v);
      if (key === 'pushPreviewHidden') setPushPreviewHidden((v) => !v);
    },
    []
  );

  return (
    <OrbixaContext.Provider
      value={{
        workspace: WORKSPACE,
        user,
        isLocked,
        hasSeenSplash,
        workspaceSlug,
        people,
        conversations,
        channels,
        activity,
        tasks,
        devices,
        deptSubTeams,
        deptInvites,
        biometricEnabled,
        screenshotShield,
        stripExif,
        quietHours,
        pushPreviewHidden,
        toastMessage,
        setWorkspaceSlug,
        markSplashSeen,
        unlockApp,
        lockApp,
        signInAsRole,
        updateProfile,
        signOut,
        sendDirectMessage,
        sendChannelMessage,
        votePoll,
        createPoll,
        addThreadReply,
        createChannel,
        markActivityRead,
        markAllActivityRead,
        updateTaskStatus,
        removeDevice,
        linkDemoDevice,
        markPeerVerified,
        addDeptInvite,
        resendDeptInvite,
        revokeDeptInvite,
        addDeptSubTeam,
        toggleSetting,
        showToast,
      }}
    >
      {children}
    </OrbixaContext.Provider>
  );
}

export function useOrbixa() {
  const ctx = useContext(OrbixaContext);
  if (!ctx) throw new Error('useOrbixa must be used inside OrbixaProvider');
  return ctx;
}
