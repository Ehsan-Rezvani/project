import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole, Notification } from '@/types/types';
import { MOCK_USERS, MOCK_NOTIFICATIONS } from '@/services/mockData';

// ─── Auth Store ───────────────────────────────────────────────────────────────
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, _password: string) => {
        // Mock login — replace with real API call
        const found = MOCK_USERS.find(u => u.email === email);
        if (found) {
          set({ user: found, isAuthenticated: true });
          return { success: true };
        }
        return { success: false, error: 'auth:errors.invalidCredentials' };
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      setUser: (user) => set({ user, isAuthenticated: !!user }),
    }),
    {
      name: 'expohub_auth',
      partialize: (s) => ({ user: s.user, isAuthenticated: s.isAuthenticated }),
    }
  )
);

// ─── Language Store ───────────────────────────────────────────────────────────
interface LangState {
  language: 'en' | 'fa';
  isRTL: boolean;
  setLanguage: (lang: 'en' | 'fa') => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      language: 'en',
      isRTL: false,
      setLanguage: (lang) => {
        set({ language: lang, isRTL: lang === 'fa' });
        document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
      },
    }),
    { name: 'expohub_lang' }
  )
);

// ─── Notifications Store ───────────────────────────────────────────────────────
interface NotifState {
  notifications: Notification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (n: Notification) => void;
}

export const useNotifStore = create<NotifState>((set) => ({
  notifications: MOCK_NOTIFICATIONS,
  unreadCount: MOCK_NOTIFICATIONS.filter(n => !n.read).length,
  markRead: (id) =>
    set((s) => {
      const updated = s.notifications.map(n => n.id === id ? { ...n, read: true } : n);
      return { notifications: updated, unreadCount: updated.filter(n => !n.read).length };
    }),
  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0,
    })),
  addNotification: (n) =>
    set((s) => ({
      notifications: [n, ...s.notifications],
      unreadCount: s.unreadCount + (n.read ? 0 : 1),
    })),
}));

// ─── Sidebar Store ─────────────────────────────────────────────────────────────
interface SidebarState {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  open: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isOpen: false,
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  close: () => set({ isOpen: false }),
  open: () => set({ isOpen: true }),
}));

// ─── Role permissions helper ───────────────────────────────────────────────────
export const ROLE_DASHBOARDS: Record<UserRole, string> = {
  admin: '/admin',
  organizer: '/organizer',
  moderator: '/moderator',
  exhibitor: '/exhibitor',
  visitor: '/visitor',
};
