import type {
  User, Exhibition, Booth, Session, Ticket,
  Conversation, Lead, BoothContent, Notification, ExhibitorApplication,
} from '@/types/types';

// ─── Users ───────────────────────────────────────────────────────────────────
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Admin', email: 'admin@expohub.com', role: 'admin', status: 'active', createdAt: '2024-01-01', organization: 'ExpoHub HQ' },
  { id: 'u2', name: 'Omar Organizer', email: 'organizer@expohub.com', role: 'organizer', status: 'active', createdAt: '2024-02-10', organization: 'TechFairs Inc.' },
  { id: 'u3', name: 'Mia Moderator', email: 'moderator@expohub.com', role: 'moderator', status: 'active', createdAt: '2024-03-05', organization: 'ExpoHub HQ' },
  { id: 'u4', name: 'Eva Exhibitor', email: 'exhibitor@expohub.com', role: 'exhibitor', status: 'active', createdAt: '2024-03-20', organization: 'TechCorp Ltd.' },
  { id: 'u5', name: 'Victor Visitor', email: 'visitor@expohub.com', role: 'visitor', status: 'active', createdAt: '2024-04-01' },
  { id: 'u6', name: 'Sara Smith', email: 'sara@example.com', role: 'exhibitor', status: 'active', createdAt: '2024-04-15', organization: 'Innovate Co.' },
  { id: 'u7', name: 'James Park', email: 'james@example.com', role: 'visitor', status: 'active', createdAt: '2024-04-20' },
  { id: 'u8', name: 'Leila Nazari', email: 'leila@example.com', role: 'organizer', status: 'inactive', createdAt: '2024-05-01', organization: 'Expo Masters' },
];

export const DEMO_CREDENTIALS: Record<string, { email: string; password: string; role: string }> = {
  admin:     { email: 'admin@expohub.com',     password: 'demo1234', role: 'admin' },
  organizer: { email: 'organizer@expohub.com', password: 'demo1234', role: 'organizer' },
  moderator: { email: 'moderator@expohub.com', password: 'demo1234', role: 'moderator' },
  exhibitor: { email: 'exhibitor@expohub.com', password: 'demo1234', role: 'exhibitor' },
  visitor:   { email: 'visitor@expohub.com',   password: 'demo1234', role: 'visitor' },
};

// ─── Exhibitions ─────────────────────────────────────────────────────────────
export const MOCK_EXHIBITIONS: Exhibition[] = [
  {
    id: 'e1', name: 'TechWorld 2025', description: 'The largest technology exhibition showcasing cutting-edge innovations across AI, robotics, and green tech.',
    type: 'hybrid', status: 'ongoing', startDate: '2025-06-10', endDate: '2025-06-15',
    location: 'Tehran International Fair', organizerId: 'u2', organizerName: 'Omar Organizer',
    exhibitorCount: 124, visitorCount: 8500, tags: ['technology', 'AI', 'innovation'],
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
  },
  {
    id: 'e2', name: 'Green Energy Expo', description: 'Connecting sustainable energy producers with buyers and investors worldwide.',
    type: 'virtual', status: 'published', startDate: '2025-07-20', endDate: '2025-07-22',
    virtualLink: 'https://virtual.expohub.com/green-energy', organizerId: 'u2', organizerName: 'Omar Organizer',
    exhibitorCount: 67, visitorCount: 3200, tags: ['energy', 'sustainability', 'green'],
    coverImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800',
  },
  {
    id: 'e3', name: 'Health & MedTech 2025', description: 'Annual medical technology and healthcare innovation exhibition.',
    type: 'physical', status: 'published', startDate: '2025-08-05', endDate: '2025-08-08',
    location: 'Milad Tower Exhibition Center', organizerId: 'u8', organizerName: 'Leila Nazari',
    exhibitorCount: 89, visitorCount: 0, tags: ['healthcare', 'medtech', 'pharma'],
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
  },
  {
    id: 'e4', name: 'AgriFood Innovation', description: 'Showcasing the future of agriculture and food technology.',
    type: 'hybrid', status: 'draft', startDate: '2025-09-15', endDate: '2025-09-18',
    location: 'Isfahan Exhibition Ground', organizerId: 'u2', organizerName: 'Omar Organizer',
    exhibitorCount: 0, visitorCount: 0, tags: ['agriculture', 'food', 'innovation'],
    coverImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
  },
  {
    id: 'e5', name: 'Finance & Fintech Summit', description: 'Where traditional finance meets digital innovation.',
    type: 'virtual', status: 'completed', startDate: '2025-03-10', endDate: '2025-03-12',
    virtualLink: 'https://virtual.expohub.com/fintech', organizerId: 'u2', organizerName: 'Omar Organizer',
    exhibitorCount: 45, visitorCount: 5100, tags: ['finance', 'fintech', 'banking'],
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
  },
];

// ─── Booths ───────────────────────────────────────────────────────────────────
export const MOCK_BOOTHS: Booth[] = [
  { id: 'b1', exhibitionId: 'e1', exhibitorId: 'u4', exhibitorName: 'Eva Exhibitor', company: 'TechCorp Ltd.', boothNumber: 'A-01', size: 'large', status: 'assigned', description: 'AI and Machine Learning solutions', category: 'Artificial Intelligence', tags: ['AI', 'ML', 'cloud'] },
  { id: 'b2', exhibitionId: 'e1', exhibitorId: 'u6', exhibitorName: 'Sara Smith', company: 'Innovate Co.', boothNumber: 'A-02', size: 'medium', status: 'assigned', description: 'IoT devices and smart home solutions', category: 'IoT', tags: ['IoT', 'smart-home'] },
  { id: 'b3', exhibitionId: 'e1', boothNumber: 'B-01', size: 'small', status: 'available', tags: [] },
  { id: 'b4', exhibitionId: 'e1', boothNumber: 'B-02', size: 'medium', status: 'available', tags: [] },
  { id: 'b5', exhibitionId: 'e1', boothNumber: 'C-01', size: 'large', status: 'available', tags: [] },
];

// ─── Sessions ─────────────────────────────────────────────────────────────────
export const MOCK_SESSIONS: Session[] = [
  { id: 's1', exhibitionId: 'e1', title: 'AI in Manufacturing: Next 5 Years', description: 'Deep dive into how AI is transforming manufacturing processes.', speaker: 'Dr. Sarah Chen', speakerTitle: 'CTO, AI Dynamics', startTime: '2025-06-10T10:00:00', duration: 60, room: 'Hall A', status: 'scheduled', attendeeCount: 320, maxAttendees: 500 },
  { id: 's2', exhibitionId: 'e1', title: 'Quantum Computing Fundamentals', description: 'Introduction to quantum computing for business leaders.', speaker: 'Prof. Ahmed Hassan', speakerTitle: 'MIT Professor', startTime: '2025-06-10T14:00:00', duration: 90, room: 'Hall B', status: 'live', attendeeCount: 180, maxAttendees: 200 },
  { id: 's3', exhibitionId: 'e1', title: 'Cybersecurity in the Cloud Era', speaker: 'James Wilson', speakerTitle: 'CISO, SecureNet', startTime: '2025-06-11T09:00:00', duration: 45, room: 'Hall C', status: 'scheduled', attendeeCount: 95 },
  { id: 's4', exhibitionId: 'e2', title: 'Solar Energy: ROI Analysis', speaker: 'Maria Rodriguez', speakerTitle: 'Energy Consultant', startTime: '2025-07-20T11:00:00', duration: 60, virtualLink: 'https://meet.expohub.com/s4', status: 'scheduled', attendeeCount: 210 },
  { id: 's5', exhibitionId: 'e3', title: 'Digital Health Records: Best Practices', speaker: 'Dr. Reza Ahmadi', speakerTitle: 'Chief Medical Officer', startTime: '2025-08-05T10:30:00', duration: 75, room: 'Auditorium', status: 'scheduled', attendeeCount: 0 },
];

// ─── Tickets ──────────────────────────────────────────────────────────────────
export const MOCK_TICKETS: Ticket[] = [
  {
    id: 't1', userId: 'u5', exhibitionId: 'e1', exhibitionName: 'TechWorld 2025',
    ticketCode: 'TW2025-VIP-001', type: 'vip', ticketType: 'vip',
    startDate: '2025-06-10', endDate: '2025-06-15', status: 'active',
    checkedIn: true, checkedInAt: '2025-06-10T09:45:00',
  },
  {
    id: 't2', userId: 'u5', exhibitionId: 'e2', exhibitionName: 'Green Energy Expo',
    ticketCode: 'GEE-STD-042', type: 'standard', ticketType: 'standard',
    startDate: '2025-07-20', endDate: '2025-07-22', status: 'active',
    checkedIn: false,
  },
  {
    id: 't3', userId: 'u5', exhibitionId: 'e5', exhibitionName: 'Finance & Fintech Summit',
    ticketCode: 'FFS-STD-118', type: 'standard', ticketType: 'standard',
    startDate: '2025-03-10', endDate: '2025-03-12', status: 'used',
    checkedIn: true, checkedInAt: '2025-03-10T10:05:00',
  },
];

// ─── Conversations ────────────────────────────────────────────────────────────
export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1', boothId: 'b1', boothName: 'TechCorp Ltd. Booth', visitorId: 'u5', visitorName: 'Victor Visitor',
    exhibitorId: 'u4', exhibitorName: 'Eva Exhibitor', lastMessage: 'Sure, we can arrange a demo for you!',
    lastActivity: '2025-06-10T11:30:00', unreadCount: 2,
    messages: [
      { id: 'm1', conversationId: 'c1', senderId: 'u5', senderName: 'Victor Visitor', senderRole: 'visitor', text: 'Hello, I am interested in your AI solutions.', timestamp: '2025-06-10T11:15:00', read: true },
      { id: 'm2', conversationId: 'c1', senderId: 'u4', senderName: 'Eva Exhibitor', senderRole: 'exhibitor', text: 'Hi Victor! Great to hear from you. What specific area are you interested in?', timestamp: '2025-06-10T11:20:00', read: true },
      { id: 'm3', conversationId: 'c1', senderId: 'u5', senderName: 'Victor Visitor', senderRole: 'visitor', text: 'Mostly predictive analytics for logistics.', timestamp: '2025-06-10T11:25:00', read: true },
      { id: 'm4', conversationId: 'c1', senderId: 'u4', senderName: 'Eva Exhibitor', senderRole: 'exhibitor', text: 'Sure, we can arrange a demo for you!', timestamp: '2025-06-10T11:30:00', read: false },
    ],
  },
  {
    id: 'c2', boothId: 'b2', boothName: 'Innovate Co. Booth', visitorId: 'u7', visitorName: 'James Park',
    exhibitorId: 'u6', exhibitorName: 'Sara Smith', lastMessage: 'We have a special offer for bulk orders.',
    lastActivity: '2025-06-10T14:00:00', unreadCount: 0,
    messages: [
      { id: 'm5', conversationId: 'c2', senderId: 'u7', senderName: 'James Park', senderRole: 'visitor', text: 'What IoT sensors do you offer?', timestamp: '2025-06-10T13:50:00', read: true },
      { id: 'm6', conversationId: 'c2', senderId: 'u6', senderName: 'Sara Smith', senderRole: 'exhibitor', text: 'We have a special offer for bulk orders.', timestamp: '2025-06-10T14:00:00', read: true },
    ],
  },
];

// ─── Leads ────────────────────────────────────────────────────────────────────
export const MOCK_LEADS: Lead[] = [
  {
    id: 'l1', exhibitorId: 'u4', visitorId: 'u5',
    name: 'Victor Visitor', visitorName: 'Victor Visitor',
    email: 'visitor@expohub.com', visitorEmail: 'visitor@expohub.com',
    company: 'LogiTech Corp', visitorCompany: 'LogiTech Corp',
    phone: '+1-555-0101',
    boothId: 'b1', visitedAt: '2025-06-10T11:15:00', interactedAt: '2025-06-10T11:15:00',
    notes: 'Interested in predictive analytics demo',
  },
  {
    id: 'l2', exhibitorId: 'u4', visitorId: 'u7',
    name: 'James Park', visitorName: 'James Park',
    email: 'james@example.com', visitorEmail: 'james@example.com',
    company: 'Park Industries', visitorCompany: 'Park Industries',
    phone: '+1-555-0189',
    boothId: 'b1', visitedAt: '2025-06-10T13:00:00', interactedAt: '2025-06-10T13:00:00',
    notes: 'Requested product brochure',
  },
  {
    id: 'l3', exhibitorId: 'u4', visitorId: 'u8',
    name: 'Leila Nazari', visitorName: 'Leila Nazari',
    email: 'leila@example.com', visitorEmail: 'leila@example.com',
    boothId: 'b1', visitedAt: '2025-06-10T15:30:00', interactedAt: '2025-06-10T15:30:00',
  },
];

// ─── Booth Content ────────────────────────────────────────────────────────────
export const MOCK_BOOTH_CONTENT: BoothContent[] = [
  { id: 'bc1', boothId: 'b1', type: 'image', name: 'booth-banner.jpg', url: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800', size: '1.2 MB', uploadedAt: '2025-06-01' },
  { id: 'bc2', boothId: 'b1', type: 'image', name: 'product-showcase.jpg', url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800', size: '980 KB', uploadedAt: '2025-06-01' },
  { id: 'bc3', boothId: 'b1', type: 'document', name: 'Company Brochure 2025.pdf', url: '#', size: '3.4 MB', uploadedAt: '2025-06-02' },
  { id: 'bc4', boothId: 'b1', type: 'video', name: 'product-demo.mp4', url: '#', size: '45 MB', uploadedAt: '2025-06-03' },
];

// ─── Notifications ────────────────────────────────────────────────────────────
export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'u4', type: 'message', title: 'New message from Victor', body: 'Victor Visitor sent a message at your booth.', read: false, createdAt: '2025-06-10T11:15:00', link: '/exhibitor/chat' },
  { id: 'n2', userId: 'u4', type: 'approval', title: 'Booth approved', body: 'Your booth for TechWorld 2025 has been approved.', read: false, createdAt: '2025-06-05T09:00:00' },
  { id: 'n3', userId: 'u4', type: 'reminder', title: 'Session starting soon', body: 'AI in Manufacturing starts in 30 minutes.', read: true, createdAt: '2025-06-10T09:30:00' },
  { id: 'n4', userId: 'u2', type: 'system', title: 'New exhibitor application', body: 'TechCorp Ltd. applied for TechWorld 2025.', read: false, createdAt: '2025-06-03T14:00:00', link: '/organizer/exhibitors' },
  { id: 'n5', userId: 'u5', type: 'reminder', title: 'Session tomorrow', body: 'Quantum Computing Fundamentals is tomorrow at 14:00.', read: true, createdAt: '2025-06-09T08:00:00' },
];

// ─── Exhibitor Applications ────────────────────────────────────────────────────
export const MOCK_APPLICATIONS: ExhibitorApplication[] = [
  { id: 'a1', exhibitionId: 'e1', exhibitionName: 'TechWorld 2025', exhibitorId: 'u4', exhibitorName: 'Eva Exhibitor', company: 'TechCorp Ltd.', status: 'approved', submittedAt: '2025-05-20' },
  { id: 'a2', exhibitionId: 'e1', exhibitionName: 'TechWorld 2025', exhibitorId: 'u6', exhibitorName: 'Sara Smith', company: 'Innovate Co.', status: 'approved', submittedAt: '2025-05-22' },
  { id: 'a3', exhibitionId: 'e2', exhibitionName: 'Green Energy Expo', exhibitorId: 'u4', exhibitorName: 'Eva Exhibitor', company: 'TechCorp Ltd.', status: 'pending', submittedAt: '2025-06-01' },
  { id: 'a4', exhibitionId: 'e1', exhibitionName: 'TechWorld 2025', exhibitorId: 'u8', exhibitorName: 'Leila Nazari', company: 'Expo Masters', status: 'pending', submittedAt: '2025-05-28' },
  { id: 'a5', exhibitionId: 'e3', exhibitionName: 'Health & MedTech 2025', exhibitorId: 'u6', exhibitorName: 'Sara Smith', company: 'Innovate Co.', status: 'rejected', submittedAt: '2025-05-15', notes: 'Does not match exhibition category' },
];

// ─── Recent Check-ins ──────────────────────────────────────────────────────────
export const MOCK_CHECKINS = [
  { id: 'ci1', name: 'Victor Visitor', ticketCode: 'TW2025-VIP-001', time: '09:45', type: 'VIP' },
  { id: 'ci2', name: 'James Park', ticketCode: 'TW2025-STD-024', time: '10:02', type: 'Standard' },
  { id: 'ci3', name: 'Maryam Hosseini', ticketCode: 'TW2025-STD-055', time: '10:18', type: 'Standard' },
  { id: 'ci4', name: 'David Kim', ticketCode: 'TW2025-VIP-007', time: '10:35', type: 'VIP' },
  { id: 'ci5', name: 'Fatima Al-Hassan', ticketCode: 'TW2025-STD-091', time: '10:52', type: 'Standard' },
];

// ─── Bookmarked Booths ─────────────────────────────────────────────────────────
export const MOCK_BOOKMARKS = [
  { id: 'bk1', company: 'TechCorp Ltd.', boothNumber: 'A-01', exhibition: 'TechWorld 2025', savedOn: '2025-06-10', boothId: 'b1' },
  { id: 'bk2', company: 'Innovate Co.', boothNumber: 'A-02', exhibition: 'TechWorld 2025', savedOn: '2025-06-10', boothId: 'b2' },
];

// ─── Analytics data ────────────────────────────────────────────────────────────
export const MOCK_USER_GROWTH = [
  { month: 'Jan', users: 120 }, { month: 'Feb', users: 190 }, { month: 'Mar', users: 310 },
  { month: 'Apr', users: 480 }, { month: 'May', users: 650 }, { month: 'Jun', users: 820 },
];

export const MOCK_VISITOR_TRENDS = [
  { day: 'Mon', visitors: 420 }, { day: 'Tue', visitors: 680 }, { day: 'Wed', visitors: 890 },
  { day: 'Thu', visitors: 760 }, { day: 'Fri', visitors: 1100 }, { day: 'Sat', visitors: 950 }, { day: 'Sun', visitors: 540 },
];
