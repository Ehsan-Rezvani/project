import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, type Column } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MOCK_SESSIONS } from '@/services/mockData';
import type { Session } from '@/types/types';

export default function OrganizerSessionsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [sessions, setSessions] = useState(MOCK_SESSIONS);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', speaker: '', startTime: '', duration: '60', room: '' });

  const columns: Column<Session>[] = [
    { key: 'title', header: t('organizer.sessions.sessionTitle'), render: r => <span className="font-medium text-foreground">{r.title}</span> },
    { key: 'speaker', header: t('organizer.sessions.speaker'), render: r => (
      <div><p className="text-sm">{r.speaker}</p><p className="text-xs text-muted-foreground">{r.speakerTitle}</p></div>
    )},
    { key: 'startTime', header: t('organizer.sessions.startTime'), render: r => new Date(r.startTime).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }) },
    { key: 'duration', header: t('organizer.sessions.duration'), render: r => `${r.duration} min` },
    { key: 'room', header: t('organizer.sessions.room'), render: r => r.room ?? r.virtualLink ?? '—' },
    { key: 'attendeeCount', header: 'Attendees', render: r => r.attendeeCount },
    { key: 'status', header: 'Status', render: r => <StatusBadge status={r.status} dot /> },
  ];

  const handleCreate = () => {
    if (!form.title || !form.speaker) { toast.error('Fill required fields'); return; }
    setSessions(prev => [...prev, {
      id: `s${Date.now()}`, exhibitionId: 'e1', title: form.title, speaker: form.speaker,
      startTime: form.startTime || new Date().toISOString(), duration: Number(form.duration),
      room: form.room, status: 'scheduled', attendeeCount: 0,
    }]);
    toast.success('Session created');
    setOpen(false);
    setForm({ title: '', speaker: '', startTime: '', duration: '60', room: '' });
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={t('organizer.sessions.title')}
        description={`${sessions.length} sessions total`}
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4 me-1.5" /> {t('organizer.sessions.createSession')}
          </Button>
        }
      />

      <SectionCard noPadding>
        <DataTable columns={columns} data={sessions} keyExtractor={s => s.id} />
      </SectionCard>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg">
          <DialogHeader><DialogTitle>{t('organizer.sessions.createSession')}</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            {[
              { label: t('organizer.sessions.sessionTitle'), key: 'title', placeholder: 'Session title' },
              { label: t('organizer.sessions.speaker'), key: 'speaker', placeholder: 'Speaker name' },
              { label: t('organizer.sessions.room'), key: 'room', placeholder: 'Hall A or https://...' },
            ].map(f => (
              <div key={f.key} className="space-y-1.5">
                <Label>{f.label}</Label>
                <Input placeholder={f.placeholder} value={(form as Record<string, string>)[f.key]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t('organizer.sessions.startTime')}</Label>
                <Input type="datetime-local" value={form.startTime}
                  onChange={e => setForm(prev => ({ ...prev, startTime: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>{t('organizer.sessions.duration')}</Label>
                <Input type="number" value={form.duration}
                  onChange={e => setForm(prev => ({ ...prev, duration: e.target.value }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>{t('common:actions.cancel')}</Button>
            <Button onClick={handleCreate}>{t('common:actions.create')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
