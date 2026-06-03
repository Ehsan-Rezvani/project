import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bookmark, BookmarkX, Store, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, EmptyState } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { MOCK_BOOTHS } from '@/services/mockData';
import type { Booth } from '@/types/types';

export default function VisitorBookmarksPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  // Demo: show first 3 assigned booths as bookmarked
  const [bookmarked, setBookmarked] = useState<Booth[]>(MOCK_BOOTHS.filter(b => b.status === 'assigned').slice(0, 3));

  const remove = (id: string) => {
    setBookmarked(prev => prev.filter(b => b.id !== id));
    toast.info('Bookmark removed');
  };

  return (
    <DashboardLayout>
      <PageHeader title={t('visitor.bookmarks.title')} description={`${bookmarked.length} bookmarked booths`} />

      {bookmarked.length === 0 ? (
        <EmptyState icon={Bookmark} title="No bookmarks yet"
          description="Browse exhibitions and bookmark booths to see them here."
          action={<Button asChild><Link to="/exhibitions">Browse Exhibitions</Link></Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {bookmarked.map(booth => (
            <div key={booth.id} className="rounded-lg border border-border bg-card p-4 flex flex-col h-full">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-foreground text-balance">{booth.company}</p>
                  <p className="text-xs text-muted-foreground">Booth #{booth.boothNumber}</p>
                </div>
                <button onClick={() => remove(booth.id)}
                  className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0">
                  <BookmarkX className="h-4 w-4" />
                </button>
              </div>
              {booth.description && (
                <p className="text-sm text-muted-foreground flex-1 text-pretty line-clamp-2">{booth.description}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mt-2">
                <StatusBadge status={booth.size} />
                {booth.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{tag}</span>
                ))}
              </div>
              <Link to={`/exhibitions/${booth.exhibitionId}/booths`}
                className="mt-3 pt-3 border-t border-border flex items-center gap-1 text-xs text-primary font-medium hover:underline">
                Visit Booth <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
