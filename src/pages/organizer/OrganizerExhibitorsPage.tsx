import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, X } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, type Column } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { MOCK_APPLICATIONS } from '@/services/mockData';
import type { ExhibitorApplication } from '@/types/types';

export default function OrganizerExhibitorsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [applications, setApplications] = useState(MOCK_APPLICATIONS);

  const updateStatus = (id: string, status: 'approved' | 'rejected') => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast.success(`Application ${status}`);
  };

  const columns: Column<ExhibitorApplication>[] = [
    { key: 'exhibitorName', header: t('organizer.exhibitors.company'), render: r => (
      <div>
        <p className="font-medium text-foreground">{r.company}</p>
        <p className="text-xs text-muted-foreground">{r.exhibitorName}</p>
      </div>
    )},
    { key: 'exhibitionName', header: 'Exhibition', render: r => <span className="text-sm text-muted-foreground">{r.exhibitionName}</span> },
    { key: 'submittedAt', header: t('moderator.approvals.submitted'), render: r => new Date(r.submittedAt).toLocaleDateString() },
    { key: 'status', header: t('organizer.exhibitors.status'), render: r => <StatusBadge status={r.status} dot /> },
    {
      key: 'actions', header: '',
      render: r => r.status === 'pending' ? (
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="outline" className="h-7 gap-1 text-xs"
            onClick={() => updateStatus(r.id, 'approved')}>
            <Check className="h-3 w-3" /> {t('common:actions.approve')}
          </Button>
          <Button size="sm" variant="outline" className="h-7 gap-1 text-xs text-destructive hover:text-destructive"
            onClick={() => updateStatus(r.id, 'rejected')}>
            <X className="h-3 w-3" /> {t('common:actions.reject')}
          </Button>
        </div>
      ) : <span className="text-xs text-muted-foreground">—</span>,
    },
  ];

  const pending = applications.filter(a => a.status === 'pending').length;

  return (
    <DashboardLayout>
      <PageHeader
        title={t('organizer.exhibitors.title')}
        description={pending > 0 ? `${pending} pending approval` : 'All applications reviewed'}
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={applications} keyExtractor={a => a.id} />
      </SectionCard>
    </DashboardLayout>
  );
}
