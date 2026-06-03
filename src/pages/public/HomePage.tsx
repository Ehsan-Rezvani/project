import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Building2, Globe2, Users2, Zap, CheckCircle2 } from 'lucide-react';
import PublicLayout from '@/layouts/PublicLayout';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/common/StatusBadge';
import { MOCK_EXHIBITIONS } from '@/services/mockData';

export default function HomePage() {
  const { t } = useTranslation();
  const featured = MOCK_EXHIBITIONS.filter(e => e.status === 'ongoing' || e.status === 'published').slice(0, 3);

  const features = [
    { icon: Building2, title: 'Physical Exhibitions', desc: 'Manage on-site events with booth assignments, QR check-in, and floor plans.' },
    { icon: Globe2, title: 'Virtual Exhibitions', desc: 'Run fully online exhibitions with virtual booths, live chats, and streaming.' },
    { icon: Users2, title: 'Multi-Role Access', desc: 'Dedicated dashboards for admins, organizers, moderators, exhibitors, and visitors.' },
    { icon: Zap, title: 'Real-Time Features', desc: 'Live chat, live visitor tracking, and instant notifications across all roles.' },
  ];

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background pt-16 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary mb-5">
            <Zap className="h-3 w-3" /> National Exhibition Management Platform
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight text-balance">
            Manage Every Exhibition<br />
            <span className="text-primary">Physical or Virtual</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            ExpoHub is the complete platform for organizing, managing, and attending world-class exhibitions — from international trade shows to virtual product launches.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg">
              <Link to="/register">{t('nav.register')} <ArrowRight className="h-4 w-4 ms-1.5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/exhibitions">{t('nav.exhibitions')}</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {['500+ Exhibitions', '50,000+ Visitors', '10,000+ Exhibitors', 'RTL Support'].map(item => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground text-balance">Everything You Need</h2>
            <p className="text-muted-foreground mt-2">A complete toolkit for modern exhibition management.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(f => (
              <div key={f.title} className="rounded-lg border border-border bg-card p-5 h-full">
                <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-balance">{f.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Exhibitions */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground text-balance">Featured Exhibitions</h2>
              <p className="text-muted-foreground text-sm mt-1">Discover upcoming and ongoing events.</p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/exhibitions">{t('nav.exhibitions')} <ArrowRight className="h-3.5 w-3.5 ms-1" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map(ex => (
              <Link key={ex.id} to={`/exhibitions/${ex.id}`}
                className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-md transition-shadow group h-full flex flex-col">
                <div className="aspect-[16/9] bg-muted overflow-hidden">
                  {ex.coverImage
                    ? <img src={ex.coverImage} alt={ex.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    : <div className="w-full h-full flex items-center justify-center"><Building2 className="h-10 w-10 text-muted-foreground/30" /></div>}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-foreground text-balance flex-1">{ex.name}</h3>
                    <StatusBadge status={ex.status} dot />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 flex-1 text-pretty">{ex.description}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{new Date(ex.startDate).toLocaleDateString()}</span>
                    <StatusBadge status={ex.type} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-balance">Ready to host your exhibition?</h2>
          <p className="mt-3 text-primary-foreground/80">Join thousands of organizers, exhibitors, and visitors on ExpoHub.</p>
          <Button asChild size="lg" variant="ghost"
            className="mt-6 border border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10">
            <Link to="/register">Get Started Free <ArrowRight className="h-4 w-4 ms-1.5" /></Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
