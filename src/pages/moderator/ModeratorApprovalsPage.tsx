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

export default function ModeratorApprovalsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [applications, setApplications] = useState(MOCK_APPLICATIONS);

  const update = (id: string, status: 'approved' | 'rejected') => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast.success(`Application ${status}`);
  };

  const columns: Column<ExhibitorApplication>[] = [
    { key: 'company', header: t('moderator.approvals.company'), render: r => (
      <div>
        <p className="font-medium text-foreground">{r.company}</p>
        <p className="text-xs text-muted-foreground">{r.exhibitorName}</p>
      </div>
    )},
    { key: 'exhibitionName', header: t('moderator.approvals.exhibition') },
    { key: 'submittedAt', header: t('moderator.approvals.submitted'), render: r => new Date(r.submittedAt).toLocaleDateString() },
    { key: 'notes', header: 'Notes', render: r => <span className="text-xs text-muted-foreground">{r.notes ?? '—'}</span> },
    { key: 'status', header: 'Status', render: r => <StatusBadge status={r.status} dot /> },
    {
      key: 'actions', header: '',
      render: r => r.status === 'pending' ? (
        <div className="flex gap-1.5">
          <Button size="sm" onClick={() => update(r.id, 'approved')} className="h-7 gap-1 text-xs">
            <Check className="h-3 w-3" /> {t('common:actions.approve')}
          </Button>
          <Button size="sm" variant="outline" onClick={() => update(r.id, 'rejected')} className="h-7 gap-1 text-xs text-destructive hover:text-destructive">
            <X className="h-3 w-3" /> {t('common:actions.reject')}
          </Button>
        </div>
      ) : null,
    },
  ];

  const pending = applications.filter(a => a.status === 'pending');

  return (
    <DashboardLayout>
      <PageHeader
        title={t('moderator.approvals.title')}
        description={`${pending.length} ${t('moderator.approvals.pending')}`}
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={applications} keyExtractor={a => a.id} />
      </SectionCard>
    </DashboardLayout>
  );
}
