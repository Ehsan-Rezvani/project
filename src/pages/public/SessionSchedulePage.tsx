import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, Clock, Users2, MapPin, Globe, Bell, BellOff } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';
import { StatusBadge } from '@/components/common/StatusBadge';
import { PageHeader } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_SESSIONS, MOCK_EXHIBITIONS } from '@/services/mockData';
import type { Session } from '@/types/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function SessionCard({ session, onReminder }: { session: Session; onReminder?: (id: string) => void }) {
  const [reminded, setReminded] = useState(false);

  const handleReminder = () => {
    setReminded(v => !v);
    if (!reminded) toast.success('Reminder set for: ' + session.title);
    else toast.info('Reminder removed');
    onReminder?.(session.id);
  };

  return (
    <div className={cn(
      'rounded-lg border bg-card p-4 transition-colors',
      session.status === 'live' ? 'border-red-400 dark:border-red-600' : 'border-border'
    )}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <StatusBadge status={session.status} dot />
          </div>
          <h3 className="font-semibold text-foreground text-balance">{session.title}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{session.speaker}
            {session.speakerTitle && <span className="text-xs"> · {session.speakerTitle}</span>}
          </p>
        </div>
        <Button size="sm" variant="ghost" onClick={handleReminder}
          className="shrink-0 text-muted-foreground hover:text-foreground">
          {reminded ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
        </Button>
      </div>

      {session.description && (
        <p className="text-xs text-muted-foreground mt-2 text-pretty">{session.description}</p>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <CalendarDays className="h-3 w-3" />
          {new Date(session.startTime).toLocaleDateString('en-US', { dateStyle: 'medium' })}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {new Date(session.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} · {session.duration} min
        </span>
        {session.room && (
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {session.room}</span>
        )}
        {session.virtualLink && (
          <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> Online</span>
        )}
        <span className="flex items-center gap-1">
          <Users2 className="h-3 w-3" /> {session.attendeeCount} attending
          {session.maxAttendees && ` / ${session.maxAttendees}`}
        </span>
      </div>
    </div>
  );
}

export default function SessionSchedulePage() {
  const { t } = useTranslation();
  const [exhibitionFilter, setExhibitionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = MOCK_SESSIONS.filter(s => {
    const matchEx = exhibitionFilter === 'all' || s.exhibitionId === exhibitionFilter;
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchEx && matchStatus;
  });

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <PageHeader title={t('nav.sessions')} description="Browse all scheduled sessions across exhibitions." />

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <Select value={exhibitionFilter} onValueChange={setExhibitionFilter}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="All Exhibitions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Exhibitions</SelectItem>
              {MOCK_EXHIBITIONS.map(e => (
                <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-36">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="live">Live</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <CalendarDays className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">{t('table.noData')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(s => <SessionCard key={s.id} session={s} />)}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
