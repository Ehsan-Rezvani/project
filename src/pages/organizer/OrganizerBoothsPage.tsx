import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, type Column } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_BOOTHS, MOCK_APPLICATIONS } from '@/services/mockData';
import type { Booth } from '@/types/types';

export default function OrganizerBoothsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [booths, setBooths] = useState(MOCK_BOOTHS);
  const approved = MOCK_APPLICATIONS.filter(a => a.status === 'approved');

  const assignBooth = (boothId: string, exhibitorId: string) => {
    const app = approved.find(a => a.exhibitorId === exhibitorId);
    setBooths(prev => prev.map(b =>
      b.id === boothId
        ? { ...b, status: 'assigned' as const, exhibitorId, exhibitorName: app?.exhibitorName, company: app?.company }
        : b
    ));
    toast.success('Booth assigned');
  };

  const unassign = (boothId: string) => {
    setBooths(prev => prev.map(b =>
      b.id === boothId
        ? { ...b, status: 'available' as const, exhibitorId: undefined, exhibitorName: undefined, company: undefined }
        : b
    ));
    toast.info('Booth unassigned');
  };

  const columns: Column<Booth>[] = [
    { key: 'boothNumber', header: t('organizer.boothAssignment.boothId'), render: r => <span className="font-mono font-medium">#{r.boothNumber}</span> },
    { key: 'size', header: t('organizer.boothAssignment.size'), render: r => <StatusBadge status={r.size} /> },
    { key: 'company', header: 'Exhibitor', render: r => r.company ? (
      <div>
        <p className="text-sm font-medium text-foreground">{r.company}</p>
        <p className="text-xs text-muted-foreground">{r.exhibitorName}</p>
      </div>
    ) : <span className="text-muted-foreground text-sm">Unassigned</span> },
    { key: 'status', header: t('organizer.boothAssignment.assigned'), render: r => <StatusBadge status={r.status} dot /> },
    {
      key: 'actions', header: t('organizer.boothAssignment.assignTo'),
      render: r => r.status === 'available' ? (
        <Select onValueChange={v => assignBooth(r.id, v)}>
          <SelectTrigger className="w-40 h-8">
            <SelectValue placeholder="Assign to..." />
          </SelectTrigger>
          <SelectContent>
            {approved.map(a => (
              <SelectItem key={a.exhibitorId} value={a.exhibitorId}>{a.company}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Button size="sm" variant="ghost" className="h-7 text-xs text-destructive" onClick={() => unassign(r.id)}>
          Unassign
        </Button>
      ),
    },
  ];

  const assigned = booths.filter(b => b.status === 'assigned').length;
  const available = booths.filter(b => b.status === 'available').length;

  return (
    <DashboardLayout>
      <PageHeader
        title={t('organizer.boothAssignment.title')}
        description={`${assigned} assigned · ${available} available`}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {[
          { label: t('organizer.boothAssignment.assigned'), count: assigned, color: 'text-blue-600' },
          { label: t('organizer.boothAssignment.unassigned'), count: available, color: 'text-muted-foreground' },
        ].map(item => (
          <div key={item.label} className="rounded-lg border border-border bg-card p-4 text-center">
            <p className={`text-2xl font-bold ${item.color}`}>{item.count}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      <SectionCard noPadding>
        <DataTable columns={columns} data={booths} keyExtractor={b => b.id} />
      </SectionCard>
    </DashboardLayout>
  );
}
