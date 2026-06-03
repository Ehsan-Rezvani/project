import { useTranslation } from 'react-i18next';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, StatCard } from '@/components/common/SharedUI';
import { Users2, Building2, Eye, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from 'recharts';
import { MOCK_USER_GROWTH, MOCK_VISITOR_TRENDS, MOCK_EXHIBITIONS, MOCK_USERS } from '@/services/mockData';

const EXHIBITION_TYPE_DATA = [
  { name: 'Physical', count: 2 },
  { name: 'Virtual', count: 2 },
  { name: 'Hybrid', count: 1 },
];

export default function AdminAnalyticsPage() {
  const { t } = useTranslation(['dashboard', 'common']);

  return (
    <DashboardLayout>
      <PageHeader title={t('admin.analytics.title')} description="Platform-wide metrics and trends" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Users" value={MOCK_USERS.length} icon={Users2} change="+22 this month" changeType="up" />
        <StatCard title="Total Exhibitions" value={MOCK_EXHIBITIONS.length} icon={Building2} />
        <StatCard title="Total Visitors" value="14,800" icon={Eye} change="+8% this week" changeType="up" />
        <StatCard title="Revenue (USD)" value="$48,200" icon={TrendingUp} change="+15% vs last month" changeType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <SectionCard title={t('admin.analytics.userGrowth')} description="Monthly new registrations">
          <div className="w-full min-w-0 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_USER_GROWTH}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Line type="monotone" dataKey="users" stroke="hsl(215,70%,35%)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title={t('admin.analytics.visitorTrends')} description="Daily visitor count this week">
          <div className="w-full min-w-0 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_VISITOR_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Bar dataKey="visitors" fill="hsl(152,60%,40%)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <SectionCard title={t('admin.analytics.exhibitionStats')} description="Exhibition type distribution">
        <div className="w-full min-w-0 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={EXHIBITION_TYPE_DATA} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={70} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
              <Bar dataKey="count" fill="hsl(215,70%,35%)" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>
    </DashboardLayout>
  );
}
