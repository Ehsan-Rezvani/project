import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Eye } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, type Column } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MOCK_CONVERSATIONS } from '@/services/mockData';
import type { Conversation } from '@/types/types';
import { cn } from '@/lib/utils';

export default function ModeratorChatMonitorPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);

  const columns: Column<Conversation>[] = [
    { key: 'boothName', header: t('moderator.chatMonitor.booth'), render: r => <span className="font-medium text-foreground">{r.boothName}</span> },
    { key: 'visitorName', header: 'Visitor', render: r => r.visitorName },
    { key: 'exhibitorName', header: 'Exhibitor', render: r => r.exhibitorName },
    { key: 'messages', header: t('moderator.chatMonitor.messages'), render: r => r.messages.length },
    { key: 'lastActivity', header: t('moderator.chatMonitor.lastActivity'), render: r => new Date(r.lastActivity).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }) },
    {
      key: 'actions', header: '',
      render: r => (
        <Button size="sm" variant="outline" className="h-7 gap-1 text-xs" onClick={() => setActiveConv(r)}>
          <Eye className="h-3 w-3" /> {t('moderator.chatMonitor.view')}
        </Button>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader title={t('moderator.chatMonitor.title')} description={`${MOCK_CONVERSATIONS.length} active conversations`} />
      <SectionCard noPadding>
        <DataTable columns={columns} data={MOCK_CONVERSATIONS} keyExtractor={c => c.id} />
      </SectionCard>

      <Dialog open={!!activeConv} onOpenChange={() => setActiveConv(null)}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg">
          <DialogHeader>
            <DialogTitle>{activeConv?.boothName} — {activeConv?.visitorName}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-72 rounded-md border border-border bg-muted/20 p-3">
            <div className="space-y-3">
              {activeConv?.messages.map(msg => (
                <div key={msg.id} className={cn('flex flex-col', msg.senderRole === 'visitor' ? 'items-start' : 'items-end')}>
                  <span className="text-xs text-muted-foreground mb-0.5">{msg.senderName}</span>
                  <div className={cn('max-w-[75%] rounded-lg px-3 py-2 text-sm',
                    msg.senderRole === 'visitor'
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-primary text-primary-foreground'
                  )}>
                    {msg.text}
                  </div>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {new Date(msg.timestamp).toLocaleTimeString('en-US', { timeStyle: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
