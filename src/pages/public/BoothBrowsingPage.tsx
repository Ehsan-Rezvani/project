import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Store, MessageSquare, Bookmark, BookmarkCheck, ArrowLeft } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SearchBar, PageHeader } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import { MOCK_EXHIBITIONS, MOCK_BOOTHS, MOCK_BOOTH_CONTENT } from '@/services/mockData';
import { toast } from 'sonner';

export default function BoothBrowsingPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [activeBoothId, setActiveBoothId] = useState<string | null>(null);

  const exhibition = MOCK_EXHIBITIONS.find(e => e.id === id) ?? MOCK_EXHIBITIONS[0];
  const booths = MOCK_BOOTHS.filter(b => b.exhibitionId === (id ?? 'e1') && b.status === 'assigned');
  const filtered = booths.filter(b =>
    (b.company ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (b.description ?? '').toLowerCase().includes(search.toLowerCase())
  );
  const activeBooth = filtered.find(b => b.id === activeBoothId);
  const activeContent = MOCK_BOOTH_CONTENT.filter(c => c.boothId === activeBoothId);

  const toggleBookmark = (boothId: string) => {
    setBookmarked(prev => {
      const next = new Set(prev);
      if (next.has(boothId)) { next.delete(boothId); toast.info('Bookmark removed'); }
      else { next.add(boothId); toast.success('Booth bookmarked'); }
      return next;
    });
  };

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link to={`/exhibitions/${exhibition.id}`} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-3.5 w-3.5" /> {exhibition.name}
        </Link>
        <PageHeader title="Browse Booths" description={`Explore exhibitors at ${exhibition.name}`} />

        <SearchBar value={search} onChange={setSearch} className="mb-4 max-w-sm" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Booth list */}
          <div className="lg:col-span-1 space-y-2">
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground py-4 text-center">{t('table.noData')}</p>
            )}
            {filtered.map(booth => (
              <div key={booth.id}
                onClick={() => setActiveBoothId(booth.id)}
                className={`rounded-lg border p-3 cursor-pointer transition-colors hover:border-primary/50 ${
                  activeBoothId === booth.id ? 'border-primary bg-primary/5' : 'border-border bg-card'
                }`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-foreground truncate">{booth.company}</p>
                    <p className="text-xs text-muted-foreground">Booth #{booth.boothNumber}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <StatusBadge status={booth.size} />
                    <button onClick={e => { e.stopPropagation(); toggleBookmark(booth.id); }}
                      className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                      {bookmarked.has(booth.id)
                        ? <BookmarkCheck className="h-3.5 w-3.5 text-primary" />
                        : <Bookmark className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
                {booth.description && <p className="text-xs text-muted-foreground mt-1.5 line-clamp-1 text-pretty">{booth.description}</p>}
              </div>
            ))}
          </div>

          {/* Booth detail */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-card">
            {!activeBooth ? (
              <div className="flex flex-col items-center justify-center h-64 text-center p-4">
                <Store className="h-10 w-10 text-muted-foreground/30 mb-3" />
                <p className="font-medium text-foreground">Select a booth to view details</p>
                <p className="text-sm text-muted-foreground mt-1">Click any booth on the left to explore it</p>
              </div>
            ) : (
              <div className="p-4">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-foreground text-balance">{activeBooth.company}</h2>
                    <p className="text-sm text-muted-foreground">Booth #{activeBooth.boothNumber} · {activeBooth.category}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button size="sm" variant="outline" onClick={() => toggleBookmark(activeBooth.id)}>
                      {bookmarked.has(activeBooth.id)
                        ? <><BookmarkCheck className="h-3.5 w-3.5 me-1.5 text-primary" /> Saved</>
                        : <><Bookmark className="h-3.5 w-3.5 me-1.5" /> Save</>}
                    </Button>
                    <Button size="sm" onClick={() => toast.info('Chat feature coming soon')}>
                      <MessageSquare className="h-3.5 w-3.5 me-1.5" /> Chat
                    </Button>
                  </div>
                </div>

                {activeBooth.description && (
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">{activeBooth.description}</p>
                )}

                {/* Images */}
                {activeContent.filter(c => c.type === 'image').length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Gallery</p>
                    <div className="grid grid-cols-2 gap-2">
                      {activeContent.filter(c => c.type === 'image').map(img => (
                        <div key={img.id} className="aspect-video rounded-md overflow-hidden bg-muted">
                          <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Documents */}
                {activeContent.filter(c => c.type === 'document').length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Documents</p>
                    <div className="space-y-1.5">
                      {activeContent.filter(c => c.type === 'document').map(doc => (
                        <div key={doc.id} className="flex items-center gap-2 rounded border border-border bg-muted/30 px-3 py-2 text-sm">
                          <span className="flex-1 text-foreground truncate">{doc.name}</span>
                          <span className="text-xs text-muted-foreground shrink-0">{doc.size}</span>
                          <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" onClick={() => window.open(doc.url, '_blank')}>Download</Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
