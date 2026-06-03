import { useTranslation } from 'react-i18next';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, StatCard } from '@/components/common/SharedUI';
import { Users2, Store, CalendarDays, UserCheck } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from 'recharts';
import { MOCK_VISITOR_TRENDS } from '@/services/mockData';

const BOOTH_VISITS = [
  { booth: 'TechCorp', visits: 340 },
  { booth: 'Innovate Co.', visits: 210 },
  { booth: 'GreenTech', visits: 180 },
  { booth: 'DataSys', visits: 145 },
  { booth: 'IoT Hub', visits: 98 },
];

export default function OrganizerAnalyticsPage() {
  const { t } = useTranslation(['dashboard', 'common']);

  return (
    <DashboardLayout>
      <PageHeader title={t('organizer.analytics.title')} description="Per-exhibition performance metrics" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title={t('organizer.analytics.visitors')} value="8,500" icon={Users2} change="+320 today" changeType="up" />
        <StatCard title={t('organizer.analytics.boothVisits')} value="23,400" icon={Store} />
        <StatCard title={t('organizer.analytics.sessionAttendance')} value="1,890" icon={CalendarDays} />
        <StatCard title={t('organizer.analytics.leads')} value="512" icon={UserCheck} change="+24 today" changeType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionCard title="Daily Visitors" description="Visitor footfall this week">
          <div className="w-full min-w-0 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_VISITOR_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Line type="monotone" dataKey="visitors" stroke="hsl(215,70%,35%)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Top Booths by Visits">
          <div className="w-full min-w-0 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BOOTH_VISITS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="booth" type="category" tick={{ fontSize: 11 }} width={80} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Bar dataKey="visits" fill="hsl(152,60%,40%)" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}
