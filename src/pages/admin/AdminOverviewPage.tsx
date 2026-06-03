import { useTranslation } from 'react-i18next';
import { Users2, Building2, Activity, Eye } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, StatCard, SectionCard, DataTable, type Column } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { MOCK_USERS, MOCK_EXHIBITIONS, MOCK_USER_GROWTH } from '@/services/mockData';
import type { User } from '@/types/types';

export default function AdminOverviewPage() {
  const { t } = useTranslation(['dashboard', 'common']);

  const stats = [
    { title: t('admin.overview.totalUsers'), value: MOCK_USERS.length, icon: Users2, change: '+12% this month', changeType: 'up' as const },
    { title: t('admin.overview.totalExhibitions'), value: MOCK_EXHIBITIONS.length, icon: Building2 },
    { title: t('admin.overview.activeExhibitions'), value: MOCK_EXHIBITIONS.filter(e => e.status === 'ongoing').length, icon: Activity, change: '1 live now', changeType: 'up' as const },
    { title: t('admin.overview.totalVisitors'), value: '14,800', icon: Eye, change: '+8% this week', changeType: 'up' as const },
  ];

  const recentUserCols: Column<User>[] = [
    { key: 'name', header: t('admin.users.name') },
    { key: 'email', header: t('admin.users.email') },
    { key: 'role', header: t('admin.users.role'), render: r => <StatusBadge status={r.role} label={t(`common:roles.${r.role}`)} /> },
    { key: 'status', header: t('admin.users.status'), render: r => <StatusBadge status={r.status} dot /> },
    { key: 'createdAt', header: t('admin.users.joined'), render: r => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <DashboardLayout>
      <PageHeader title={t('admin.overview.title')} />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map(s => <StatCard key={s.title} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <SectionCard title="User Growth" description="New registrations over the last 6 months">
          <div className="w-full min-w-0 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_USER_GROWTH}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(215,70%,35%)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="hsl(215,70%,35%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 12 }} className="fill-muted-foreground" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Area type="monotone" dataKey="users" stroke="hsl(215,70%,35%)" fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Exhibition Status Breakdown">
          <div className="space-y-3 py-2">
            {['draft', 'published', 'ongoing', 'completed'].map(status => {
              const count = MOCK_EXHIBITIONS.filter(e => e.status === status).length;
              const pct = Math.round((count / MOCK_EXHIBITIONS.length) * 100);
              return (
                <div key={status}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <StatusBadge status={status} />
                    <span className="text-muted-foreground">{count} ({pct}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>

      <SectionCard title={t('admin.overview.recentActivity')} noPadding>
        <DataTable
          columns={recentUserCols}
          data={MOCK_USERS.slice(0, 5)}
          keyExtractor={u => u.id}
        />
      </SectionCard>
    </DashboardLayout>
  );
}
