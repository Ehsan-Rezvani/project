import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Building2, ArrowRight } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, EmptyState } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { MOCK_EXHIBITIONS } from '@/services/mockData';

export default function VisitorExhibitionsPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  // Show a subset as "joined" for demo
  const joined = MOCK_EXHIBITIONS.slice(0, 3);

  return (
    <DashboardLayout>
      <PageHeader title={t('visitor.joinedExhibitions.title')} description={`${joined.length} exhibitions joined`} />

      {joined.length === 0 ? (
        <EmptyState icon={Building2} title="No joined exhibitions"
          description="Register for exhibitions to see them here."
          action={<Button asChild><Link to="/exhibitions">Explore Exhibitions</Link></Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {joined.map(ex => (
            <Link key={ex.id} to={`/exhibitions/${ex.id}`}
              className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full">
              <div className="aspect-[16/9] bg-muted overflow-hidden">
                {ex.coverImage
                  ? <img src={ex.coverImage} alt={ex.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  : <div className="w-full h-full flex items-center justify-center"><Building2 className="h-8 w-8 text-muted-foreground/30" /></div>
                }
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-start gap-2 mb-2">
                  <h3 className="flex-1 font-semibold text-foreground text-balance">{ex.name}</h3>
                  <StatusBadge status={ex.status} dot />
                </div>
                <p className="text-xs text-muted-foreground flex-1 text-pretty line-clamp-2">{ex.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{new Date(ex.startDate).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1 text-xs text-primary font-medium">
                    View <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
