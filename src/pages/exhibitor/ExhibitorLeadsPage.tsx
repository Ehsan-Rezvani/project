import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, StickyNote } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, SearchBar, type Column } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { MOCK_LEADS } from '@/services/mockData';
import type { Lead } from '@/types/types';
import { toast } from 'sonner';

export default function ExhibitorLeadsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [leads, setLeads] = useState(MOCK_LEADS);
  const [search, setSearch] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [note, setNote] = useState('');

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    (l.company ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const saveNote = () => {
    if (!activeLead) return;
    setLeads(prev => prev.map(l => l.id === activeLead.id ? { ...l, notes: note } : l));
    toast.success('Note saved');
    setNoteOpen(false);
  };

  const columns: Column<Lead>[] = [
    { key: 'name', header: t('exhibitor.leads.name'), render: r => <span className="font-medium text-foreground">{r.name}</span> },
    { key: 'email', header: t('exhibitor.leads.email'), render: r => <span className="text-muted-foreground">{r.email}</span> },
    { key: 'company', header: t('exhibitor.leads.company'), render: r => r.company ?? '—' },
    { key: 'phone', header: 'Phone', render: r => <span className="text-muted-foreground">{r.phone ?? '—'}</span> },
    { key: 'visitedAt', header: t('exhibitor.leads.visitedAt'), render: r => new Date(r.visitedAt).toLocaleDateString() },
    { key: 'notes', header: 'Notes', render: r => <span className="text-xs text-muted-foreground truncate max-w-[100px] block">{r.notes ?? '—'}</span> },
    {
      key: 'actions', header: '',
      render: r => (
        <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-muted-foreground"
          onClick={() => { setActiveLead(r); setNote(r.notes ?? ''); setNoteOpen(true); }}>
          <StickyNote className="h-3.5 w-3.5" />
        </Button>
      ),
    },
  ];

  const exportCsv = () => {
    const csv = ['Name,Email,Company,Phone,Visited']
      .concat(filtered.map(l => `${l.name},${l.email},${l.company ?? ''},${l.phone ?? ''},${l.visitedAt}`))
      .join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'leads.csv';
    a.click();
    toast.success('Leads exported');
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={t('exhibitor.leads.title')}
        description={`${filtered.length} leads collected`}
        actions={
          <Button size="sm" variant="outline" onClick={exportCsv}>
            <Download className="h-4 w-4 me-1.5" /> {t('exhibitor.leads.export')}
          </Button>
        }
      />

      <SectionCard noPadding
        actions={<div className="p-2"><SearchBar value={search} onChange={setSearch} className="w-48" /></div>}
      >
        <DataTable columns={columns} data={filtered} keyExtractor={l => l.id} />
      </SectionCard>

      <Dialog open={noteOpen} onOpenChange={setNoteOpen}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg">
          <DialogHeader><DialogTitle>Note — {activeLead?.name}</DialogTitle></DialogHeader>
          <Textarea rows={5} value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note about this lead..." />
          <DialogFooter>
            <Button variant="outline" onClick={() => setNoteOpen(false)}>{t('common:actions.cancel')}</Button>
            <Button onClick={saveNote}>{t('common:actions.save')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
