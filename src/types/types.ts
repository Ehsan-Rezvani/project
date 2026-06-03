export type UserRole = 'admin' | 'organizer' | 'moderator' | 'exhibitor' | 'visitor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  organization?: string;
  phone?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export type ExhibitionType = 'physical' | 'virtual' | 'hybrid';
export type ExhibitionStatus = 'draft' | 'published' | 'ongoing' | 'completed';

export interface Exhibition {
  id: string;
  name: string;
  description: string;
  type: ExhibitionType;
  status: ExhibitionStatus;
  startDate: string;
  endDate: string;
  location?: string;
  virtualLink?: string;
  organizerId: string;
  organizerName: string;
  exhibitorCount: number;
  visitorCount: number;
  coverImage?: string;
  tags: string[];
}

export type BoothStatus = 'available' | 'assigned' | 'pending';

export interface Booth {
  id: string;
  exhibitionId: string;
  exhibitorId?: string;
  exhibitorName?: string;
  company?: string;
  boothNumber: string;
  size: 'small' | 'medium' | 'large';
  status: BoothStatus;
  description?: string;
  category?: string;
  tags: string[];
}

export type SessionStatus = 'scheduled' | 'live' | 'completed';

export interface Session {
  id: string;
  exhibitionId: string;
  title: string;
  description?: string;
  speaker: string;
  speakerTitle?: string;
  startTime: string;
  duration: number;
  room?: string;
  virtualLink?: string;
  status: SessionStatus;
  attendeeCount: number;
  maxAttendees?: number;
}

export type TicketType = 'standard' | 'vip';
export type TicketStatus = 'active' | 'used' | 'cancelled';

export interface Ticket {
  id: string;
  userId: string;
  exhibitionId: string;
  exhibitionName: string;
  ticketCode: string;
  /** @alias ticketType – kept for legacy use */
  type: TicketType;
  ticketType: TicketType;
  startDate: string;
  endDate: string;
  status: TicketStatus;
  checkedIn: boolean;
  checkedInAt?: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
  read?: boolean;
}

export interface Conversation {
  id: string;
  boothId: string;
  boothName: string;
  visitorId: string;
  visitorName: string;
  exhibitorId: string;
  exhibitorName: string;
  lastMessage: string;
  lastActivity: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface Lead {
  id: string;
  exhibitorId: string;
  visitorId: string;
  /** Display name */
  name: string;
  visitorName: string;
  /** Display email */
  email: string;
  visitorEmail: string;
  /** Display company */
  company?: string;
  visitorCompany?: string;
  phone?: string;
  boothId: string;
  /** ISO timestamp when the visitor interacted */
  visitedAt: string;
  interactedAt: string;
  notes?: string;
}

export interface BoothContent {
  id: string;
  boothId: string;
  type: 'image' | 'video' | 'document';
  name: string;
  url: string;
  size: string;
  uploadedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'approval' | 'reminder' | 'system';
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface ExhibitorApplication {
  id: string;
  exhibitionId: string;
  exhibitionName: string;
  exhibitorId: string;
  exhibitorName: string;
  company: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  notes?: string;
}
