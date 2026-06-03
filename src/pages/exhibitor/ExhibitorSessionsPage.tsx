import { useTranslation } from 'react-i18next';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, EmptyState } from '@/components/common/SharedUI';
import { SessionCard } from '@/pages/public/SessionSchedulePage';
import { MOCK_SESSIONS } from '@/services/mockData';
import { CalendarDays } from 'lucide-react';

export default function ExhibitorSessionsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  // In a real app, filter by exhibitor's boothId/exhibitorId
  const sessions = MOCK_SESSIONS;

  return (
    <DashboardLayout>
      <PageHeader
        title={t('exhibitor.sessions.title')}
        description={`${sessions.length} sessions you're participating in`}
      />

      {sessions.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No sessions yet" description="Sessions you are scheduled to participate in will appear here." />
      ) : (
        <div className="space-y-3 max-w-2xl">
          {sessions.map(s => <SessionCard key={s.id} session={s} />)}
        </div>
      )}
    </DashboardLayout>
  );
}
