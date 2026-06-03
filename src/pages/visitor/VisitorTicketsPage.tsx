import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Ticket, QrCode } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, EmptyState } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { MOCK_TICKETS } from '@/services/mockData';

export default function VisitorTicketsPage() {
  const { t } = useTranslation(['dashboard', 'common']);

  return (
    <DashboardLayout>
      <PageHeader title={t('visitor.tickets.title')} description={`${MOCK_TICKETS.length} tickets`} />

      {MOCK_TICKETS.length === 0 ? (
        <EmptyState icon={Ticket} title="No tickets yet" description="Register for exhibitions to get your tickets here."
          action={<Button asChild><Link to="/exhibitions">Browse Exhibitions</Link></Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_TICKETS.map(ticket => (
            <SectionCard key={ticket.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-foreground text-balance">{ticket.exhibitionName}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {new Date(ticket.startDate).toLocaleDateString('en-US', { dateStyle: 'long' })}
                    {' — '}
                    {new Date(ticket.endDate).toLocaleDateString('en-US', { dateStyle: 'long' })}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <StatusBadge status={ticket.ticketType.toLowerCase()} label={ticket.ticketType} />
                    <StatusBadge status={ticket.status} dot />
                  </div>
                  <p className="text-xs font-mono text-muted-foreground mt-2">{ticket.ticketCode}</p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline">
                      <QrCode className="h-4 w-4 me-1.5" /> {t('visitor.tickets.viewQR')}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-sm">
                    <DialogHeader><DialogTitle>{ticket.exhibitionName}</DialogTitle></DialogHeader>
                    <div className="flex flex-col items-center py-4">
                      {/* QR placeholder */}
                      <div className="w-48 h-48 bg-foreground rounded-lg flex items-center justify-center mb-3">
                        <QrCode className="h-32 w-32 text-background" />
                      </div>
                      <p className="font-mono font-bold text-lg tracking-widest text-foreground">{ticket.ticketCode}</p>
                      <p className="text-xs text-muted-foreground mt-1">{ticket.ticketType} · {ticket.status}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </SectionCard>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
