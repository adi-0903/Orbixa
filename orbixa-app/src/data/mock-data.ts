export type UserRole = 'EMPLOYEE' | 'DEPT_MGR';

export interface MobileUser {
  id: string;
  name: string;
  firstName: string;
  initials: string;
  email: string;
  phone?: string;
  timezone?: string;
  managerName?: string;
  role: UserRole;
  roleLabel: string;
  jobTitle: string;
  dept: string;
  subTeam: string;
  city: string;
  tzCode: string;
  online: boolean;
  verified: boolean;
  deviceId: string;
  avatarBg: string;
  avatarFg?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text?: string;
  time: string;
  isMe: boolean;
  status?: 'SENT' | 'DELIVERED' | 'READ';
  type: 'text' | 'file' | 'voice' | 'poll' | 'broadcast';
  fileName?: string;
  fileMeta?: string;
  voiceDuration?: string;
  voicePlayed?: string;
  pollQuestion?: string;
  pollOptions?: { id: string; label: string; votes: number }[];
  votedOptionId?: string;
  reactions?: { emoji: string; count: number; mine?: boolean }[];
  replyCount?: number;
  replies?: { id: string; senderName: string; text: string; time: string }[];
  dispatchNo?: string;
}

export interface Conversation {
  id: string;
  peerId: string;
  peerName: string;
  initials: string;
  avatarBg: string;
  avatarFg?: string;
  avatarBorder?: string;
  preview: string;
  time: string;
  unread: number;
  online: boolean;
  verified: boolean;
  tzLabel: string;
  epoch: number;
  deviceId: string;
  readState: 'READ' | 'DELIVERED' | 'SENT';
  messages: ChatMessage[];
}

export interface ChannelItem {
  id: string;
  index: string;
  name: string;
  type: 'BROADCAST' | 'PRIVATE' | 'TEAM';
  dept: string;
  members: number;
  verifiedCount: number;
  lastTime: string;
  epoch: number;
  meter: number; // 1-5
  unread?: boolean;
  featured?: boolean;
  dispatchTitle?: string;
  dispatchAuthor?: string;
  dispatchNo?: string;
  messages: ChatMessage[];
}

export interface ActivityItem {
  id: string;
  kind: 'MENTION' | 'APPROVAL' | 'SECURITY' | 'BROADCAST' | 'THREAD';
  title: string;
  subtitle: string;
  time: string;
  targetRoute: string;
  unread: boolean;
}

export interface TaskItem {
  id: string;
  code: string;
  title: string;
  requester: string;
  dept: string;
  due: string;
  priority: 'HIGH' | 'MED' | 'LOW';
  status: 'PENDING' | 'APPROVED' | 'DECLINED';
}

export interface LinkedDevice {
  id: string;
  name: string;
  platform: 'iOS' | 'iPadOS' | 'Android' | 'Desktop';
  location: string;
  lastActive: string;
  keyId: string;
  current: boolean;
  trusted: boolean;
}

export interface DeptSubTeam {
  id: string;
  code: string;
  name: string;
  seats: number;
  online: number;
  lead: string;
  top: number;
  left?: number;
  right?: number;
}

export interface DeptInvite {
  id: string;
  name: string;
  email: string;
  subTeam: string;
  expiresInHours: number;
  role: 'EMPLOYEE' | 'DEPT_MGR';
}

export const WORKSPACE = {
  name: 'Kestrel Labs',
  initials: 'KL',
  url: 'kestrel.orbixa.app',
  domain: 'kestrellabs.io',
  epoch: 14,
  securityLabel: 'SEC·E2EE',
};

export const DEMO_USERS: Record<UserRole, MobileUser> = {
  EMPLOYEE: {
    id: 'KL-037',
    name: 'Claire Moreau',
    firstName: 'Claire',
    initials: 'CM',
    email: 'claire.moreau@kestrel.co',
    phone: '+33 6 48 12 90 34',
    timezone: 'Paris, FR · CET (UTC+1)',
    managerName: 'Maya Sato',
    role: 'EMPLOYEE',
    roleLabel: 'EMPLOYEE',
    jobTitle: 'Backend Engineer',
    dept: 'Engineering',
    subTeam: 'Platform',
    city: 'Paris',
    tzCode: 'PAR',
    online: true,
    verified: true,
    deviceId: '#D-5F12',
    avatarBg: '#3B48E8',
  },
  DEPT_MGR: {
    id: 'KL-018',
    name: 'Maya Sato',
    firstName: 'Maya',
    initials: 'MS',
    email: 'maya.sato@kestrel.co',
    phone: '+81 90 4812 9034',
    timezone: 'Tokyo, JP · JST (UTC+9)',
    managerName: 'Elena Rostova',
    role: 'DEPT_MGR',
    roleLabel: 'DEPT·MGR',
    jobTitle: 'Principal Engineer',
    dept: 'Engineering',
    subTeam: 'Platform',
    city: 'Tokyo',
    tzCode: 'TYO',
    online: true,
    verified: true,
    deviceId: '#D-8A4F',
    avatarBg: '#080A0F',
  },
};

export const PEOPLE: MobileUser[] = [
  {
    id: 'KL-004',
    name: 'Lukas Weber',
    firstName: 'Lukas',
    initials: 'LW',
    email: 'lukas.weber@kestrel.co',
    role: 'DEPT_MGR',
    roleLabel: 'SECURITY',
    jobTitle: 'Head of Security',
    dept: 'Security',
    subTeam: 'Compliance',
    city: 'Zurich',
    tzCode: 'ZRH',
    online: true,
    verified: true,
    deviceId: '#D-3C19',
    avatarBg: '#080A0F',
  },
  {
    id: 'KL-009',
    name: 'Sora Takahashi',
    firstName: 'Sora',
    initials: 'ST',
    email: 'sora.takahashi@kestrel.co',
    role: 'DEPT_MGR',
    roleLabel: 'DESIGN',
    jobTitle: 'VP Design',
    dept: 'Design',
    subTeam: 'Design Systems',
    city: 'Tokyo',
    tzCode: 'TYO',
    online: true,
    verified: true,
    deviceId: '#D-6B20',
    avatarBg: '#3B48E8',
  },
  {
    id: 'KL-022',
    name: 'Hannah Lind',
    firstName: 'Hannah',
    initials: 'HL',
    email: 'hannah.lind@kestrel.co',
    role: 'DEPT_MGR',
    roleLabel: 'OPS',
    jobTitle: 'Operations Lead',
    dept: 'Operations',
    subTeam: 'Field Ops',
    city: 'Stockholm',
    tzCode: 'STO',
    online: true,
    verified: true,
    deviceId: '#D-9D04',
    avatarBg: '#065F46',
  },
  {
    id: 'KL-001',
    name: 'Elena Rostova',
    firstName: 'Elena',
    initials: 'ER',
    email: 'elena.rostova@kestrel.co',
    role: 'DEPT_MGR',
    roleLabel: 'EXEC',
    jobTitle: 'Managing Director',
    dept: 'Operations',
    subTeam: 'Leadership',
    city: 'Zurich',
    tzCode: 'ZRH',
    online: false,
    verified: true,
    deviceId: '#D-1A02',
    avatarBg: '#475569',
  },
  {
    id: 'KL-031',
    name: 'Arjun Nair',
    firstName: 'Arjun',
    initials: 'AN',
    email: 'arjun.nair@kestrel.co',
    role: 'EMPLOYEE',
    roleLabel: 'ENG',
    jobTitle: 'Platform Engineer',
    dept: 'Engineering',
    subTeam: 'Infrastructure',
    city: 'London',
    tzCode: 'LON',
    online: true,
    verified: true,
    deviceId: '#D-7B02',
    avatarBg: '#334155',
  },
  {
    id: 'KL-042',
    name: 'Tomas Lindqvist',
    firstName: 'Tomas',
    initials: 'TL',
    email: 'tomas.l@kestrel.co',
    role: 'EMPLOYEE',
    roleLabel: 'DESIGN',
    jobTitle: 'Product Designer',
    dept: 'Design',
    subTeam: 'Product Design',
    city: 'Stockholm',
    tzCode: 'STO',
    online: false,
    verified: true,
    deviceId: '#D-4E11',
    avatarBg: '#1E293B',
  },
  {
    id: 'KL-045',
    name: 'Mei Chen',
    firstName: 'Mei',
    initials: 'MC',
    email: 'mei.chen@kestrel.co',
    role: 'EMPLOYEE',
    roleLabel: 'MOBILE',
    jobTitle: 'Mobile Engineer',
    dept: 'Engineering',
    subTeam: 'Mobile',
    city: 'Singapore',
    tzCode: 'SGP',
    online: true,
    verified: false,
    deviceId: '#D-9E41',
    avatarBg: '#0F172A',
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'dm-lukas',
    peerId: 'KL-004',
    peerName: 'Lukas Weber',
    initials: 'LW',
    avatarBg: '#080A0F',
    preview: 'Q4_Spec.pdf · Verified enclave upload',
    time: '09:41',
    unread: 2,
    online: true,
    verified: true,
    tzLabel: 'ZRH 09:41 · ONLINE · VERIFIED',
    epoch: 14,
    deviceId: '#D-3C19',
    readState: 'DELIVERED',
    messages: [
      {
        id: 'm1',
        senderId: 'KL-004',
        senderName: 'LUKAS WEBER',
        type: 'text',
        text: 'Uploaded the updated Zurich hardware enclave spec. Can you verify the MLS rotation cadence?',
        time: '09:38',
        isMe: false,
        reactions: [{ emoji: '👍', count: 1 }],
      },
      {
        id: 'm2',
        senderId: 'KL-004',
        senderName: 'LUKAS WEBER',
        type: 'file',
        fileName: 'Q4_Spec.pdf',
        fileMeta: 'AES-256 · 4.2 MB · VERIFIED',
        time: '09:39',
        isMe: false,
      },
      {
        id: 'm3',
        senderId: 'me',
        senderName: 'YOU',
        type: 'text',
        text: 'Reviewed section 3. 24h key rotation looks solid across all 5 devices.',
        time: '09:40',
        isMe: true,
        status: 'READ',
        replyCount: 2,
        replies: [
          { id: 'r1', senderName: 'Lukas Weber', text: 'Great — I will lock epoch #14 before noon.', time: '09:40' },
          { id: 'r2', senderName: 'You', text: 'Confirmed, ready for mobile rollout.', time: '09:41' },
        ],
      },
      {
        id: 'm4',
        senderId: 'KL-004',
        senderName: 'LUKAS WEBER',
        type: 'voice',
        voiceDuration: '0:42',
        voicePlayed: '0:24',
        time: '09:41',
        isMe: false,
      },
    ],
  },
  {
    id: 'dm-sora',
    peerId: 'KL-009',
    peerName: 'Sora Takahashi',
    initials: 'ST',
    avatarBg: '#EEF0FF',
    avatarFg: '#3B48E8',
    avatarBorder: 'rgba(59,72,232,0.25)',
    preview: 'Tokyo hardware audit sign-off ready',
    time: '09:18',
    unread: 1,
    online: true,
    verified: true,
    tzLabel: 'TYO 17:41 · ONLINE · VERIFIED',
    epoch: 12,
    deviceId: '#D-6B20',
    readState: 'DELIVERED',
    messages: [
      {
        id: 's1',
        senderId: 'KL-009',
        senderName: 'SORA TAKAHASHI',
        type: 'text',
        text: 'Tokyo hardware audit sign-off is ready for your quick review before the sprint demo.',
        time: '09:18',
        isMe: false,
      },
    ],
  },
  {
    id: 'dm-hannah',
    peerId: 'KL-022',
    peerName: 'Hannah Lind',
    initials: 'HL',
    avatarBg: '#F2F4F7',
    avatarFg: '#0B0E14',
    avatarBorder: '#E2E5EC',
    preview: 'Voice note · 0:42 · London ops',
    time: '08:52',
    unread: 0,
    online: true,
    verified: true,
    tzLabel: 'STO 09:52 · ONLINE · VERIFIED',
    epoch: 9,
    deviceId: '#D-9D04',
    readState: 'READ',
    messages: [
      {
        id: 'h1',
        senderId: 'KL-022',
        senderName: 'HANNAH LIND',
        type: 'voice',
        voiceDuration: '0:42',
        voicePlayed: '0:42',
        time: '08:52',
        isMe: false,
      },
    ],
  },
  {
    id: 'dm-elena',
    peerId: 'KL-001',
    peerName: 'Elena Rostova',
    initials: 'ER',
    avatarBg: '#F2F4F7',
    avatarFg: '#0B0E14',
    avatarBorder: '#E2E5EC',
    preview: 'Board deck approved for Q4 release',
    time: 'YEST',
    unread: 0,
    online: false,
    verified: true,
    tzLabel: 'ZRH · LAST SEEN YESTERDAY',
    epoch: 14,
    deviceId: '#D-1A02',
    readState: 'READ',
    messages: [
      {
        id: 'e1',
        senderId: 'KL-001',
        senderName: 'ELENA ROSTOVA',
        type: 'text',
        text: 'Board deck approved for Q4 release. Great work on the private deployment.',
        time: 'YEST',
        isMe: false,
      },
    ],
  },
  {
    id: 'dm-arjun',
    peerId: 'KL-031',
    peerName: 'Arjun Nair',
    initials: 'AN',
    avatarBg: '#F2F4F7',
    avatarFg: '#0B0E14',
    avatarBorder: '#E2E5EC',
    preview: 'Rotated SQLCipher backup keys',
    time: 'MON',
    unread: 0,
    online: true,
    verified: true,
    tzLabel: 'LON 08:41 · ONLINE · VERIFIED',
    epoch: 19,
    deviceId: '#D-7B02',
    readState: 'SENT',
    messages: [
      {
        id: 'a1',
        senderId: 'KL-031',
        senderName: 'ARJUN NAIR',
        type: 'text',
        text: 'Rotated SQLCipher backup keys and confirmed local FTS5 search stayed fast.',
        time: 'MON',
        isMe: false,
      },
    ],
  },
];

export const INITIAL_CHANNELS: ChannelItem[] = [
  {
    id: 'ch-updates',
    index: '00',
    name: '#company-updates',
    type: 'BROADCAST',
    dept: 'Everyone',
    members: 48,
    verifiedCount: 48,
    lastTime: '09:30',
    epoch: 14,
    meter: 5,
    featured: true,
    dispatchNo: 'DISPATCH 042',
    dispatchTitle: 'Q4 Hardware Enclave Rollout',
    dispatchAuthor: 'Lukas Weber',
    messages: [
      {
        id: 'b1',
        senderId: 'KL-004',
        senderName: 'LUKAS WEBER',
        type: 'broadcast',
        dispatchNo: 'DISPATCH 042',
        text: 'All company mobile devices have completed Q4 enclave rotation. Biometric app lock is mandatory starting Monday.',
        time: '09:30',
        isMe: false,
      },
      {
        id: 'b2',
        senderId: 'KL-001',
        senderName: 'ELENA ROSTOVA',
        type: 'broadcast',
        dispatchNo: 'DISPATCH 041',
        text: 'Welcome to the Zurich and Singapore engineering teams joining Orbixa this week.',
        time: 'YEST',
        isMe: false,
      },
    ],
  },
  {
    id: 'ch-board',
    index: '01',
    name: '#board-strategy',
    type: 'PRIVATE',
    dept: 'Leadership',
    members: 12,
    verifiedCount: 12,
    lastTime: '09:40',
    epoch: 14,
    meter: 4,
    unread: true,
    messages: [
      {
        id: 'bs1',
        senderId: 'KL-001',
        senderName: 'ELENA ROSTOVA',
        type: 'text',
        text: 'Final review of Q1 hiring budget is pinned inside our encrypted drive.',
        time: '09:40',
        isMe: false,
        replyCount: 3,
      },
      {
        id: 'bs2',
        senderId: 'me',
        senderName: 'YOU',
        type: 'poll',
        pollQuestion: 'Preferred slot for Q1 security audit kickoff?',
        pollOptions: [
          { id: 'o1', label: 'Tuesday · 10:00 CET', votes: 7 },
          { id: 'o2', label: 'Wednesday · 14:00 CET', votes: 4 },
          { id: 'o3', label: 'Thursday · 09:30 CET', votes: 1 },
        ],
        time: '09:41',
        isMe: true,
      },
    ],
  },
  {
    id: 'ch-eng',
    index: '02',
    name: '#eng-core',
    type: 'TEAM',
    dept: 'Engineering',
    members: 24,
    verifiedCount: 24,
    lastTime: '09:14',
    epoch: 19,
    meter: 5,
    messages: [
      {
        id: 'ec1',
        senderId: 'KL-031',
        senderName: 'ARJUN NAIR',
        type: 'text',
        text: 'Release v2.4 build passed all local encryption smoke tests on iOS & Android.',
        time: '09:14',
        isMe: false,
        reactions: [{ emoji: '🚀', count: 5 }],
      },
    ],
  },
  {
    id: 'ch-zurich',
    index: '03',
    name: '#zurich-ops',
    type: 'TEAM',
    dept: 'Operations',
    members: 9,
    verifiedCount: 9,
    lastTime: '08:30',
    epoch: 8,
    meter: 3,
    messages: [
      {
        id: 'zo1',
        senderId: 'KL-022',
        senderName: 'HANNAH LIND',
        type: 'text',
        text: 'Badge reader maintenance scheduled tonight at 22:00 CET.',
        time: '08:30',
        isMe: false,
      },
    ],
  },
  {
    id: 'ch-design',
    index: '04',
    name: '#design-sys',
    type: 'PRIVATE',
    dept: 'Design',
    members: 6,
    verifiedCount: 6,
    lastTime: 'YEST',
    epoch: 11,
    meter: 2,
    messages: [
      {
        id: 'ds1',
        senderId: 'KL-009',
        senderName: 'SORA TAKAHASHI',
        type: 'text',
        text: 'Updated orbital dock spacing tokens to match the dark-light mobile spec.',
        time: 'YEST',
        isMe: false,
      },
    ],
  },
  {
    id: 'ch-sec',
    index: '05',
    name: '#sec-incidents',
    type: 'BROADCAST',
    dept: 'Security',
    members: 5,
    verifiedCount: 5,
    lastTime: 'MON',
    epoch: 22,
    meter: 2,
    messages: [
      {
        id: 'si1',
        senderId: 'KL-004',
        senderName: 'LUKAS WEBER',
        type: 'broadcast',
        dispatchNo: 'SEC 018',
        text: 'No active incidents. All linked devices verified against enclave policy.',
        time: 'MON',
        isMe: false,
      },
    ],
  },
];

export const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: 'ac1',
    kind: 'MENTION',
    title: 'Lukas Weber mentioned you in #board-strategy',
    subtitle: '“Can you verify the MLS rotation cadence before noon?”',
    time: '09:41',
    targetRoute: '/chat/dm-lukas',
    unread: true,
  },
  {
    id: 'ac2',
    kind: 'APPROVAL',
    title: 'Approval requested · TASK-142',
    subtitle: 'Temporary production read-only key for Mobile CI',
    time: '09:24',
    targetRoute: '/tasks',
    unread: true,
  },
  {
    id: 'ac3',
    kind: 'BROADCAST',
    title: 'Dispatch 042 · #company-updates',
    subtitle: 'Q4 Hardware Enclave Rollout — Lukas Weber',
    time: '09:30',
    targetRoute: '/channel/ch-updates',
    unread: true,
  },
  {
    id: 'ac4',
    kind: 'SECURITY',
    title: 'Safety number verified with Sora Takahashi',
    subtitle: 'Device #D-6B20 matched via QR handshake',
    time: '08:50',
    targetRoute: '/settings/safety-number',
    unread: false,
  },
  {
    id: 'ac5',
    kind: 'THREAD',
    title: '2 new replies in your thread',
    subtitle: '“24h key rotation looks solid across all 5 devices.”',
    time: 'YEST',
    targetRoute: '/thread/m3',
    unread: false,
  },
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 't1',
    code: 'TASK-142',
    title: 'Approve Mobile CI Key Rotation',
    requester: 'Arjun Nair',
    dept: 'Engineering',
    due: 'Today · 14:00',
    priority: 'HIGH',
    status: 'PENDING',
  },
  {
    id: 't2',
    code: 'TASK-141',
    title: 'Review Q4 Spec Attachment Policy',
    requester: 'Lukas Weber',
    dept: 'Security',
    due: 'Today · 17:30',
    priority: 'MED',
    status: 'PENDING',
  },
  {
    id: 't3',
    code: 'TASK-138',
    title: 'Confirm Zurich Ops Handover Note',
    requester: 'Hannah Lind',
    dept: 'Operations',
    due: 'Tomorrow',
    priority: 'LOW',
    status: 'APPROVED',
  },
];

export const INITIAL_DEVICES: LinkedDevice[] = [
  {
    id: 'dev-1',
    name: 'iPhone 16 Pro',
    platform: 'iOS',
    location: 'Zurich, CH',
    lastActive: 'Active now',
    keyId: '#D-8A4F',
    current: true,
    trusted: true,
  },
  {
    id: 'dev-2',
    name: 'MacBook Pro 14"',
    platform: 'Desktop',
    location: 'Zurich, CH',
    lastActive: '14m ago',
    keyId: '#D-4C08',
    current: false,
    trusted: true,
  },
];

export const INITIAL_DEPT_SUBTEAMS: DeptSubTeam[] = [
  { id: 'st-plat', code: 'PLATFORM', name: 'Platform', seats: 6, online: 5, lead: 'Maya Sato', top: 22, left: 16 },
  { id: 'st-mob', code: 'MOBILE', name: 'Mobile', seats: 5, online: 4, lead: 'Mei Chen', top: 32, right: 16 },
  { id: 'st-sec', code: 'SECURITY', name: 'Security', seats: 4, online: 4, lead: 'Lukas Weber', top: 178, left: 16 },
  { id: 'st-inf', code: 'INFRA', name: 'Infra', seats: 3, online: 2, lead: 'Arjun Nair', top: 184, right: 20 },
];

export const INITIAL_DEPT_INVITES: DeptInvite[] = [
  { id: 'inv-1', name: 'Mei Chen', email: 'mei.chen@kestrel.co', subTeam: 'Mobile', expiresInHours: 14, role: 'EMPLOYEE' },
  { id: 'inv-2', name: 'Kenji Watanabe', email: 'kenji.w@kestrel.co', subTeam: 'Platform', expiresInHours: 38, role: 'EMPLOYEE' },
  { id: 'inv-3', name: 'Priya Menon', email: 'priya.menon@kestrel.co', subTeam: 'Security', expiresInHours: 46, role: 'DEPT_MGR' },
];
