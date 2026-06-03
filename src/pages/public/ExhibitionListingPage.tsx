import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Building2, Filter } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SearchBar, PageHeader } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_EXHIBITIONS } from '@/services/mockData';

export default function ExhibitionListingPage() {
  const { t } = useTranslation(['common', 'dashboard']);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = MOCK_EXHIBITIONS.filter(ex => {
    const matchSearch = ex.name.toLowerCase().includes(search.toLowerCase()) ||
      ex.description.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || ex.type === typeFilter;
    const matchStatus = statusFilter === 'all' || ex.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <PageHeader
          title={t('nav.exhibitions')}
          description="Discover exhibitions happening around the world — in-person and online."
        />

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <SearchBar value={search} onChange={setSearch} className="flex-1" />
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full md:w-36">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="physical">Physical</SelectItem>
              <SelectItem value="virtual">Virtual</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="published">Upcoming</SelectItem>
              <SelectItem value="ongoing">Ongoing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-4">
          {t('pagination.showing')} <span className="font-medium text-foreground">{filtered.length}</span> {t('pagination.results')}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Building2 className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">{t('table.noData')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(ex => (
              <Link key={ex.id} to={`/exhibitions/${ex.id}`}
                className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full">
                <div className="aspect-[16/9] bg-muted overflow-hidden">
                  {ex.coverImage
                    ? <img src={ex.coverImage} alt={ex.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    : <div className="w-full h-full flex items-center justify-center bg-muted">
                        <Building2 className="h-10 w-10 text-muted-foreground/30" />
                      </div>}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-start gap-2 mb-2">
                    <h3 className="font-semibold text-foreground flex-1 text-balance">{ex.name}</h3>
                    <StatusBadge status={ex.status} dot />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 flex-1 text-pretty">{ex.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {ex.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex gap-3">
                      <span>{ex.exhibitorCount} exhibitors</span>
                      <span>{ex.visitorCount.toLocaleString()} visitors</span>
                    </div>
                    <StatusBadge status={ex.type} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
