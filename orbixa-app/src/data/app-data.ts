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
  name: '',
  initials: '',
  url: '',
  domain: '',
  epoch: 0,
  securityLabel: '',
};

export const PEOPLE: MobileUser[] = [];

export const INITIAL_CONVERSATIONS: Conversation[] = [];

export const INITIAL_CHANNELS: ChannelItem[] = [];

export const INITIAL_ACTIVITY: ActivityItem[] = [];

export const INITIAL_TASKS: TaskItem[] = [];

export const INITIAL_DEVICES: LinkedDevice[] = [];

export const INITIAL_DEPT_SUBTEAMS: DeptSubTeam[] = [];

export const INITIAL_DEPT_INVITES: DeptInvite[] = [];
