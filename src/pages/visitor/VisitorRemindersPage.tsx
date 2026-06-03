import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Bell, BellOff, CalendarDays } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, EmptyState, SectionCard } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { MOCK_SESSIONS } from '@/services/mockData';
import type { Session } from '@/types/types';

export default function VisitorRemindersPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [reminded, setReminded] = useState<Set<string>>(new Set(MOCK_SESSIONS.slice(0, 2).map(s => s.id)));

  const toggle = (id: string) => {
    setReminded(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); toast.info('Reminder removed'); }
      else { next.add(id); toast.success('Reminder set!'); }
      return next;
    });
  };

  const active = MOCK_SESSIONS.filter(s => reminded.has(s.id));

  return (
    <DashboardLayout>
      <PageHeader title={t('visitor.reminders.title')} description={`${active.length} active reminders`} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Active reminders */}
        <SectionCard title="Active Reminders">
          {active.length === 0 ? (
            <EmptyState icon={Clock} title="No reminders set" description="Set reminders from the Sessions page." />
          ) : (
            <div className="space-y-3">
              {active.map(s => (
                <div key={s.id} className="flex items-start justify-between gap-3 p-3 rounded-md border border-border bg-muted/20">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground text-balance">{s.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{s.speaker}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" />
                        {new Date(s.startTime).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(s.startTime).toLocaleTimeString('en-US', { timeStyle: 'short' })}
                      </span>
                    </div>
                    <div className="mt-1.5">
                      <StatusBadge status={s.status} dot />
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => toggle(s.id)}
                    className="shrink-0 text-muted-foreground hover:text-destructive">
                    <BellOff className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </SectionCard>

        {/* All sessions */}
        <SectionCard title="All Sessions">
          <div className="space-y-2">
            {MOCK_SESSIONS.map(s => (
              <div key={s.id} className="flex items-center justify-between gap-3 py-2 border-b border-border last:border-0">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">{s.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(s.startTime).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' })}
                    {' · '}{s.duration} min
                  </p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => toggle(s.id)}
                  className={reminded.has(s.id) ? 'text-primary' : 'text-muted-foreground'}>
                  {reminded.has(s.id) ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                </Button>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}
