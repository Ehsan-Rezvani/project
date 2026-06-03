import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserPlus, MoreHorizontal, Trash2, Shield } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, DataTable, SearchBar, type Column } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_USERS } from '@/services/mockData';
import type { User } from '@/types/types';
import { toast } from 'sonner';

export default function AdminUsersPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [users, setUsers] = useState(MOCK_USERS);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const toggleStatus = (id: string) => {
    setUsers(prev => prev.map(u =>
      u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
    ));
    toast.success('User status updated');
  };

  const columns: Column<User>[] = [
    { key: 'name', header: t('admin.users.name') },
    { key: 'email', header: t('admin.users.email'), render: r => <span className="text-muted-foreground">{r.email}</span> },
    { key: 'role', header: t('admin.users.role'), render: r => <StatusBadge status={r.role} label={t(`common:roles.${r.role}`)} /> },
    { key: 'organization', header: 'Organization', render: r => <span className="text-muted-foreground">{r.organization ?? '—'}</span> },
    { key: 'status', header: t('admin.users.status'), render: r => <StatusBadge status={r.status} dot /> },
    {
      key: 'createdAt', header: t('admin.users.joined'),
      render: r => <span className="text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>,
    },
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
            <DropdownMenuItem onClick={() => toggleStatus(r.id)}>
              <Shield className="h-4 w-4 me-2" />
              {r.status === 'active' ? 'Deactivate' : 'Activate'}
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="h-4 w-4 me-2" /> {t('common:actions.delete')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title={t('admin.users.title')}
        description={`${filtered.length} users found`}
        actions={
          <Button size="sm" onClick={() => toast.info('User creation coming soon')}>
            <UserPlus className="h-4 w-4 me-1.5" /> {t('admin.users.addUser')}
          </Button>
        }
      />

      <SectionCard noPadding
        actions={
          <div className="flex items-center gap-2 p-2">
            <SearchBar value={search} onChange={setSearch} className="w-48" />
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-32 h-9">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">{t('common:roles.admin')}</SelectItem>
                <SelectItem value="organizer">{t('common:roles.organizer')}</SelectItem>
                <SelectItem value="moderator">{t('common:roles.moderator')}</SelectItem>
                <SelectItem value="exhibitor">{t('common:roles.exhibitor')}</SelectItem>
                <SelectItem value="visitor">{t('common:roles.visitor')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        }
      >
        <DataTable columns={columns} data={filtered} keyExtractor={u => u.id} />
      </SectionCard>
    </DashboardLayout>
  );
}
