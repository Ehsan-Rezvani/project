import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, SearchBar, type Column } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_EXHIBITIONS } from '@/services/mockData';
import type { Exhibition } from '@/types/types';
import { toast } from 'sonner';
import { useAuthStore } from '@/store';

export default function OrganizerExhibitionsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const { user } = useAuthStore();
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [exhibitions, setExhibitions] = useState(
    MOCK_EXHIBITIONS.filter(e => e.organizerId === user?.id || true) // show all for demo
  );

  const filtered = exhibitions.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<Exhibition>[] = [
    { key: 'name', header: t('organizer.exhibitions.name'), render: r => <span className="font-medium text-foreground">{r.name}</span> },
    { key: 'type', header: t('organizer.exhibitions.type'), render: r => <StatusBadge status={r.type} /> },
    { key: 'startDate', header: t('organizer.exhibitions.startDate'), render: r => new Date(r.startDate).toLocaleDateString() },
    { key: 'endDate', header: t('organizer.exhibitions.endDate'), render: r => new Date(r.endDate).toLocaleDateString() },
    { key: 'exhibitorCount', header: 'Exhibitors', render: r => r.exhibitorCount },
    { key: 'status', header: t('organizer.exhibitions.status'), render: r => <StatusBadge status={r.status} dot /> },
    {
      key: 'actions', header: '',
      render: r => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to={`/exhibitions/${r.id}`} className="flex items-center gap-2">
                <Eye className="h-4 w-4" /> {t('common:actions.view')}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2">
              <Edit className="h-4 w-4" /> {t('common:actions.edit')}
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive gap-2">
              <Trash2 className="h-4 w-4" /> {t('common:actions.delete')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title={t('organizer.exhibitions.title')}
        description={`${filtered.length} exhibitions`}
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4 me-1.5" /> {t('organizer.exhibitions.create')}
          </Button>
        }
      />

      <SectionCard noPadding
        actions={<div className="p-2"><SearchBar value={search} onChange={setSearch} className="w-52" /></div>}
      >
        <DataTable columns={columns} data={filtered} keyExtractor={e => e.id} />
      </SectionCard>

      {/* Create Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t('organizer.exhibitions.create')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>{t('organizer.exhibitions.name')}</Label>
              <Input placeholder="Exhibition name" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t('organizer.exhibitions.startDate')}</Label>
                <Input type="date" />
              </div>
              <div className="space-y-1.5">
                <Label>{t('organizer.exhibitions.endDate')}</Label>
                <Input type="date" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>{t('organizer.exhibitions.type')}</Label>
              <Select defaultValue="physical">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="physical">{t('organizer.exhibitions.physical')}</SelectItem>
                  <SelectItem value="virtual">{t('organizer.exhibitions.virtual')}</SelectItem>
                  <SelectItem value="hybrid">{t('organizer.exhibitions.hybrid')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>{t('common:actions.cancel')}</Button>
            <Button onClick={() => { setCreateOpen(false); toast.success('Exhibition created'); }}>
              {t('common:actions.create')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
