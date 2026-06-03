import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import {
  Globe, Sun, Moon, Bell, User, LogOut, Settings, Menu, X,
  LayoutDashboard, Users, PlusCircle, BarChart2, Building2,
  UserCheck, Monitor, QrCode, Store, Upload, MessageSquare,
  Bookmark, Clock, Ticket, CalendarDays, ListChecks, ShieldCheck,
} from 'lucide-react';
import { useAuthStore, useLangStore, useNotifStore, useSidebarStore, ROLE_DASHBOARDS } from '@/store';
import { useTheme } from '@/components/common/ThemeProvider';
import type { UserRole } from '@/types/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet, SheetContent, SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

interface NavItem {
  label: string;
  icon: React.ElementType;
  to: string;
}

function getNavItems(role: UserRole, t: (k: string) => string): NavItem[] {
  const base = (path: string) => `/${role}${path}`;
  switch (role) {
    case 'admin':
      return [
        { label: t('dashboard:sidebar.overview'), icon: LayoutDashboard, to: base('') },
        { label: t('dashboard:sidebar.users'), icon: Users, to: base('/users') },
        { label: t('dashboard:sidebar.createOrganizer'), icon: PlusCircle, to: base('/create-organizer') },
        { label: t('dashboard:sidebar.analytics'), icon: BarChart2, to: base('/analytics') },
      ];
    case 'organizer':
      return [
        { label: t('dashboard:sidebar.exhibitions'), icon: Building2, to: base('') },
        { label: t('dashboard:sidebar.exhibitors'), icon: Store, to: base('/exhibitors') },
        { label: t('dashboard:sidebar.boothAssignment'), icon: ListChecks, to: base('/booths') },
        { label: t('dashboard:sidebar.sessions'), icon: CalendarDays, to: base('/sessions') },
        { label: t('dashboard:sidebar.analytics'), icon: BarChart2, to: base('/analytics') },
      ];
    case 'moderator':
      return [
        { label: t('dashboard:sidebar.liveControl'), icon: Monitor, to: base('') },
        { label: t('dashboard:sidebar.approvals'), icon: ShieldCheck, to: base('/approvals') },
        { label: t('dashboard:sidebar.chatMonitor'), icon: MessageSquare, to: base('/chat-monitor') },
        { label: t('dashboard:sidebar.checkIn'), icon: QrCode, to: base('/check-in') },
      ];
    case 'exhibitor':
      return [
        { label: t('dashboard:sidebar.myBooth'), icon: Store, to: base('') },
        { label: t('dashboard:sidebar.content'), icon: Upload, to: base('/content') },
        { label: t('dashboard:sidebar.chat'), icon: MessageSquare, to: base('/chat') },
        { label: t('dashboard:sidebar.leads'), icon: UserCheck, to: base('/leads') },
        { label: t('dashboard:sidebar.sessions'), icon: CalendarDays, to: base('/sessions') },
      ];
    case 'visitor':
      return [
        { label: t('dashboard:sidebar.myTickets'), icon: Ticket, to: base('') },
        { label: t('dashboard:sidebar.joinedExhibitions'), icon: Building2, to: base('/exhibitions') },
        { label: t('dashboard:sidebar.bookmarks'), icon: Bookmark, to: base('/bookmarks') },
        { label: t('dashboard:sidebar.chatHistory'), icon: MessageSquare, to: base('/chat') },
        { label: t('dashboard:sidebar.reminders'), icon: Clock, to: base('/reminders') },
      ];
    default:
      return [];
  }
}

function SidebarContent({ navItems, onNavigate }: { navItems: NavItem[]; onNavigate?: () => void }) {
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <ScrollArea className="flex-1">
      <nav className="p-3 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to ||
            (item.to !== `/${location.pathname.split('/')[1]}` && location.pathname.startsWith(item.to) && item.to !== `/${location.pathname.split('/')[1]}`);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors min-h-[44px]',
                'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                isActive && 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </ScrollArea>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { t, i18n } = useTranslation(['common', 'dashboard']);
  const { user, logout } = useAuthStore();
  const { setLanguage, language } = useLangStore();
  const { notifications, unreadCount, markAllRead } = useNotifStore();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) return null;
  const navItems = getNavItems(user.role, t);
  const roleLabel = t(`roles.${user.role}`);

  const handleLangChange = (lang: 'en' | 'fa') => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-60 shrink-0 bg-sidebar border-e border-sidebar-border">
        <div className="flex items-center gap-2 px-4 h-14 border-b border-sidebar-border shrink-0">
          <div className="w-7 h-7 rounded-md bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground text-sm font-bold shrink-0">E</div>
          <span className="font-bold text-sidebar-foreground truncate">{t('appName')}</span>
        </div>
        <SidebarContent navItems={navItems} />
        <div className="p-3 border-t border-sidebar-border shrink-0">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Avatar className="h-7 w-7 shrink-0">
              <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-xs">{initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-sidebar-foreground truncate">{user.name}</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">{roleLabel}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0 bg-card">
          {/* Mobile hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-60 p-0 bg-sidebar border-sidebar-border">
              <div className="flex items-center gap-2 px-4 h-14 border-b border-sidebar-border">
                <div className="w-7 h-7 rounded-md bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground text-sm font-bold">E</div>
                <span className="font-bold text-sidebar-foreground">{t('appName')}</span>
              </div>
              <SidebarContent navItems={navItems} onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="hidden md:block" />

          <div className="flex items-center gap-1">
            {/* Language */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Globe className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleLangChange('en')}>
                  <span className={language === 'en' ? 'font-semibold' : ''}>English</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLangChange('fa')}>
                  <span className={language === 'fa' ? 'font-semibold' : ''}>فارسی</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme */}
            <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-muted-foreground">
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 end-1.5 w-2 h-2 rounded-full bg-destructive" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="font-semibold text-sm">{t('notifications.title')}</span>
                  {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" className="h-auto py-0.5 text-xs" onClick={markAllRead}>
                      {t('notifications.markAllRead')}
                    </Button>
                  )}
                </div>
                <Separator />
                <ScrollArea className="h-64">
                  {notifications.filter(n => n.userId === user.id).length === 0 ? (
                    <p className="text-center text-sm text-muted-foreground py-6">{t('notifications.noNotifications')}</p>
                  ) : (
                    notifications.filter(n => n.userId === user.id).slice(0, 8).map(n => (
                      <DropdownMenuItem key={n.id} className={cn('flex flex-col items-start gap-0.5 px-3 py-2', !n.read && 'bg-muted/50')}>
                        <span className={cn('text-sm', !n.read && 'font-medium')}>{n.title}</span>
                        <span className="text-xs text-muted-foreground">{n.body}</span>
                      </DropdownMenuItem>
                    ))
                  )}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">{initials}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to={`/${user.role}/profile`} className="flex items-center gap-2">
                    <User className="h-4 w-4" /> {t('dashboard:sidebar.profile')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive gap-2">
                  <LogOut className="h-4 w-4" /> {t('nav.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0 overflow-x-hidden p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
