import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { QrCode, CheckCircle2, Search, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, StatCard, DataTable, type Column } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MOCK_CHECKINS, MOCK_TICKETS } from '@/services/mockData';
import { StatusBadge } from '@/components/common/StatusBadge';

export default function ModeratorCheckInPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [ticketCode, setTicketCode] = useState('');
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const [checkedIn, setCheckedIn] = useState(MOCK_CHECKINS);

  const verify = () => {
    if (!ticketCode.trim()) return;
    const found = MOCK_TICKETS.find(t => t.ticketCode.toLowerCase() === ticketCode.toLowerCase().trim());
    if (found) {
      setResult('success');
      toast.success(`Check-in successful: ${found.exhibitionName}`);
    } else {
      setResult('fail');
      toast.error('Invalid ticket code');
    }
    setTicketCode('');
    setTimeout(() => setResult(null), 3000);
  };

  const checkinCols: Column<typeof MOCK_CHECKINS[0]>[] = [
    { key: 'name', header: 'Visitor', render: r => <span className="font-medium text-foreground">{r.name}</span> },
    { key: 'ticketCode', header: 'Ticket Code', render: r => <span className="font-mono text-xs text-muted-foreground">{r.ticketCode}</span> },
    { key: 'type', header: 'Type', render: r => <StatusBadge status={r.type.toLowerCase()} label={r.type} /> },
    { key: 'time', header: 'Time', render: r => r.time },
  ];

  return (
    <DashboardLayout>
      <PageHeader title={t('moderator.checkIn.title')} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title={t('moderator.checkIn.checkedIn')} value={checkedIn.length} icon={UserCheck} change="Today" changeType="up" />
        <StatCard title={t('moderator.checkIn.total')} value={MOCK_TICKETS.length} icon={QrCode} />
        <StatCard title="Check-in Rate" value={`${Math.round((checkedIn.length / MOCK_TICKETS.length) * 100)}%`} icon={CheckCircle2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Scanner */}
        <SectionCard title={t('moderator.checkIn.scan')}>
          {/* QR simulation */}
          <div className="border-2 border-dashed border-border rounded-lg h-36 flex items-center justify-center mb-4 bg-muted/20">
            <div className="text-center">
              <QrCode className="h-10 w-10 text-muted-foreground/40 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Camera QR scanner (UI only)</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t('moderator.checkIn.manual')}</Label>
            <div className="flex gap-2">
              <Input
                value={ticketCode}
                onChange={e => setTicketCode(e.target.value)}
                placeholder="TW2025-VIP-001"
                onKeyDown={e => e.key === 'Enter' && verify()}
              />
              <Button onClick={verify}>
                <Search className="h-4 w-4 me-1.5" /> {t('moderator.checkIn.verify')}
              </Button>
            </div>
          </div>

          {result && (
            <div className={`mt-3 p-3 rounded-lg flex items-center gap-2 ${
              result === 'success' ? 'bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300' : 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300'
            }`}>
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span className="text-sm font-medium">{result === 'success' ? 'Valid ticket — checked in!' : 'Invalid ticket code'}</span>
            </div>
          )}
        </SectionCard>

        {/* Recent check-ins */}
        <SectionCard title={t('moderator.checkIn.recentCheckIns')} noPadding>
          <DataTable columns={checkinCols} data={checkedIn} keyExtractor={c => c.id} />
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}
