import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';

// Public pages
import HomePage from '@/pages/public/HomePage';
import ExhibitionListingPage from '@/pages/public/ExhibitionListingPage';
import ExhibitionDetailsPage from '@/pages/public/ExhibitionDetailsPage';
import BoothBrowsingPage from '@/pages/public/BoothBrowsingPage';
import SessionSchedulePage from '@/pages/public/SessionSchedulePage';

// Auth pages
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';

// Admin pages
import AdminOverviewPage from '@/pages/admin/AdminOverviewPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import AdminCreateOrganizerPage from '@/pages/admin/AdminCreateOrganizerPage';
import AdminAnalyticsPage from '@/pages/admin/AdminAnalyticsPage';

// Organizer pages
import OrganizerExhibitionsPage from '@/pages/organizer/OrganizerExhibitionsPage';
import OrganizerExhibitorsPage from '@/pages/organizer/OrganizerExhibitorsPage';
import OrganizerBoothsPage from '@/pages/organizer/OrganizerBoothsPage';
import OrganizerSessionsPage from '@/pages/organizer/OrganizerSessionsPage';
import OrganizerAnalyticsPage from '@/pages/organizer/OrganizerAnalyticsPage';

// Moderator pages
import ModeratorLiveControlPage from '@/pages/moderator/ModeratorLiveControlPage';
import ModeratorApprovalsPage from '@/pages/moderator/ModeratorApprovalsPage';
import ModeratorChatMonitorPage from '@/pages/moderator/ModeratorChatMonitorPage';
import ModeratorCheckInPage from '@/pages/moderator/ModeratorCheckInPage';

// Exhibitor pages
import ExhibitorBoothPage from '@/pages/exhibitor/ExhibitorBoothPage';
import ExhibitorContentPage from '@/pages/exhibitor/ExhibitorContentPage';
import ExhibitorChatPage from '@/pages/exhibitor/ExhibitorChatPage';
import ExhibitorLeadsPage from '@/pages/exhibitor/ExhibitorLeadsPage';
import ExhibitorSessionsPage from '@/pages/exhibitor/ExhibitorSessionsPage';

// Visitor pages
import VisitorTicketsPage from '@/pages/visitor/VisitorTicketsPage';
import VisitorExhibitionsPage from '@/pages/visitor/VisitorExhibitionsPage';
import VisitorBookmarksPage from '@/pages/visitor/VisitorBookmarksPage';
import VisitorChatPage from '@/pages/visitor/VisitorChatPage';
import VisitorRemindersPage from '@/pages/visitor/VisitorRemindersPage';

import NotFound from '@/pages/NotFound';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  public?: boolean;
}

// Helper for protected role pages
function guard(roles: ('admin' | 'organizer' | 'moderator' | 'exhibitor' | 'visitor')[], element: ReactNode) {
  return <ProtectedRoute allowedRoles={roles}>{element}</ProtectedRoute>;
}

export const routes: RouteConfig[] = [
  // Root redirect
  { name: 'Root', path: '/', element: <Navigate to="/home" replace />, public: true },

  // Public
  { name: 'Home', path: '/home', element: <HomePage />, public: true },
  { name: 'Exhibitions', path: '/exhibitions', element: <ExhibitionListingPage />, public: true },
  { name: 'Exhibition Details', path: '/exhibitions/:id', element: <ExhibitionDetailsPage />, public: true },
  { name: 'Booth Browsing', path: '/exhibitions/:id/booths', element: <BoothBrowsingPage />, public: true },
  { name: 'Session Schedule', path: '/exhibitions/:id/sessions', element: <SessionSchedulePage />, public: true },

  // Auth
  { name: 'Login', path: '/login', element: <LoginPage />, public: true },
  { name: 'Register', path: '/register', element: <RegisterPage />, public: true },
  { name: 'Forgot Password', path: '/forgot-password', element: <ForgotPasswordPage />, public: true },

  // Admin
  { name: 'Admin Overview', path: '/admin', element: guard(['admin'], <AdminOverviewPage />) },
  { name: 'Admin Users', path: '/admin/users', element: guard(['admin'], <AdminUsersPage />) },
  { name: 'Admin Create Organizer', path: '/admin/create-organizer', element: guard(['admin'], <AdminCreateOrganizerPage />) },
  { name: 'Admin Analytics', path: '/admin/analytics', element: guard(['admin'], <AdminAnalyticsPage />) },

  // Organizer
  { name: 'Organizer Exhibitions', path: '/organizer', element: guard(['organizer'], <OrganizerExhibitionsPage />) },
  { name: 'Organizer Exhibitors', path: '/organizer/exhibitors', element: guard(['organizer'], <OrganizerExhibitorsPage />) },
  { name: 'Organizer Booths', path: '/organizer/booths', element: guard(['organizer'], <OrganizerBoothsPage />) },
  { name: 'Organizer Sessions', path: '/organizer/sessions', element: guard(['organizer'], <OrganizerSessionsPage />) },
  { name: 'Organizer Analytics', path: '/organizer/analytics', element: guard(['organizer'], <OrganizerAnalyticsPage />) },

  // Moderator
  { name: 'Moderator Live Control', path: '/moderator', element: guard(['moderator'], <ModeratorLiveControlPage />) },
  { name: 'Moderator Approvals', path: '/moderator/approvals', element: guard(['moderator'], <ModeratorApprovalsPage />) },
  { name: 'Moderator Chat Monitor', path: '/moderator/chat-monitor', element: guard(['moderator'], <ModeratorChatMonitorPage />) },
  { name: 'Moderator Check-in', path: '/moderator/check-in', element: guard(['moderator'], <ModeratorCheckInPage />) },

  // Exhibitor
  { name: 'Exhibitor Booth', path: '/exhibitor', element: guard(['exhibitor'], <ExhibitorBoothPage />) },
  { name: 'Exhibitor Content', path: '/exhibitor/content', element: guard(['exhibitor'], <ExhibitorContentPage />) },
  { name: 'Exhibitor Chat', path: '/exhibitor/chat', element: guard(['exhibitor'], <ExhibitorChatPage />) },
  { name: 'Exhibitor Leads', path: '/exhibitor/leads', element: guard(['exhibitor'], <ExhibitorLeadsPage />) },
  { name: 'Exhibitor Sessions', path: '/exhibitor/sessions', element: guard(['exhibitor'], <ExhibitorSessionsPage />) },

  // Visitor
  { name: 'Visitor Tickets', path: '/visitor', element: guard(['visitor'], <VisitorTicketsPage />) },
  { name: 'Visitor Exhibitions', path: '/visitor/exhibitions', element: guard(['visitor'], <VisitorExhibitionsPage />) },
  { name: 'Visitor Bookmarks', path: '/visitor/bookmarks', element: guard(['visitor'], <VisitorBookmarksPage />) },
  { name: 'Visitor Chat', path: '/visitor/chat', element: guard(['visitor'], <VisitorChatPage />) },
  { name: 'Visitor Reminders', path: '/visitor/reminders', element: guard(['visitor'], <VisitorRemindersPage />) },

  // 404
  { name: 'Not Found', path: '*', element: <NotFound />, public: true },
];
