import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CalendarDays, MapPin, Users2, Building2, Globe, ArrowLeft, Ticket } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MOCK_EXHIBITIONS, MOCK_BOOTHS, MOCK_SESSIONS } from '@/services/mockData';
import { SessionCard } from '@/pages/public/SessionSchedulePage';

export default function ExhibitionDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const exhibition = MOCK_EXHIBITIONS.find(e => e.id === id);

  if (!exhibition) {
    return (
      <PublicLayout>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <Building2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-xl font-semibold text-foreground">{t('errors.notFound')}</p>
          <Button asChild variant="outline" className="mt-4">
            <Link to="/exhibitions"><ArrowLeft className="h-4 w-4 me-1.5" /> Back to Exhibitions</Link>
          </Button>
        </div>
      </PublicLayout>
    );
  }

  const booths = MOCK_BOOTHS.filter(b => b.exhibitionId === id && b.status === 'assigned');
  const sessions = MOCK_SESSIONS.filter(s => s.exhibitionId === id);

  return (
    <PublicLayout>
      {/* Cover */}
      <div className="relative h-48 md:h-72 bg-muted overflow-hidden">
        {exhibition.coverImage && (
          <img src={exhibition.coverImage} alt={exhibition.name} className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 start-0 p-4 md:p-6 text-white">
          <div className="flex flex-wrap gap-2 mb-2">
            <StatusBadge status={exhibition.status} dot />
            <StatusBadge status={exhibition.type} />
          </div>
          <h1 className="text-xl md:text-3xl font-bold text-balance">{exhibition.name}</h1>
          <p className="text-sm text-white/80 mt-1">{t('common:roles.organizer')}: {exhibition.organizerName}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link to="/exhibitions" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Exhibitions
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="about">
              <TabsList className="mb-4">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="booths">Booths ({booths.length})</TabsTrigger>
                <TabsTrigger value="sessions">Sessions ({sessions.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="about">
                <div className="prose prose-sm max-w-none text-foreground">
                  <p className="text-muted-foreground leading-relaxed text-pretty">{exhibition.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {exhibition.tags.map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{tag}</span>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="booths">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {booths.length === 0
                    ? <p className="text-sm text-muted-foreground col-span-2 py-6 text-center">{t('table.noData')}</p>
                    : booths.map(booth => (
                        <Link key={booth.id} to={`/exhibitions/${id}/booths`}
                          className="rounded-lg border border-border bg-card p-4 hover:shadow-sm transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-sm text-foreground">{booth.company}</span>
                            <span className="text-xs font-mono text-muted-foreground">#{booth.boothNumber}</span>
                          </div>
                          {booth.description && <p className="text-xs text-muted-foreground text-pretty">{booth.description}</p>}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {booth.tags.map(tag => (
                              <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{tag}</span>
                            ))}
                          </div>
                        </Link>
                      ))
                  }
                </div>
              </TabsContent>

              <TabsContent value="sessions">
                <div className="space-y-3">
                  {sessions.length === 0
                    ? <p className="text-sm text-muted-foreground py-6 text-center">{t('table.noData')}</p>
                    : sessions.map(s => <SessionCard key={s.id} session={s} />)
                  }
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar info */}
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-card p-4 space-y-3">
              <h2 className="font-semibold text-foreground">Exhibition Info</h2>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <CalendarDays className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p>{new Date(exhibition.startDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                    <p>— {new Date(exhibition.endDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                  </div>
                </div>
                {exhibition.location && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0" /> {exhibition.location}
                  </div>
                )}
                {exhibition.virtualLink && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="h-4 w-4 shrink-0" />
                    <a href={exhibition.virtualLink} className="text-primary hover:underline text-xs truncate">Virtual Link</a>
                  </div>
                )}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-4 w-4 shrink-0" /> {exhibition.exhibitorCount} Exhibitors
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users2 className="h-4 w-4 shrink-0" /> {exhibition.visitorCount.toLocaleString()} Visitors
                </div>
              </div>
              {(exhibition.status === 'published' || exhibition.status === 'ongoing') && (
                <Button asChild className="w-full mt-2">
                  <Link to="/register">
                    <Ticket className="h-4 w-4 me-2" /> Register to Attend
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
