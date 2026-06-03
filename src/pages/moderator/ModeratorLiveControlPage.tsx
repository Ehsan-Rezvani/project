import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Users2, Store, CalendarDays, Play, Pause, StopCircle, Radio } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, StatCard, SectionCard } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { MOCK_EXHIBITIONS, MOCK_BOOTHS, MOCK_SESSIONS } from '@/services/mockData';
import { toast } from 'sonner';

export default function ModeratorLiveControlPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [exStatus, setExStatus] = useState<'ready' | 'live' | 'paused' | 'ended'>('live');
  const onlineCount = 347;
  const activeBooths = MOCK_BOOTHS.filter(b => b.status === 'assigned').length;
  const activeSessions = MOCK_SESSIONS.filter(s => s.status === 'live').length;

  const handleControl = (action: 'start' | 'pause' | 'end') => {
    if (action === 'start') { setExStatus('live'); toast.success('Exhibition started'); }
    else if (action === 'pause') { setExStatus('paused'); toast.info('Exhibition paused'); }
    else { setExStatus('ended'); toast.warning('Exhibition ended'); }
  };

  return (
    <DashboardLayout>
      <PageHeader title={t('moderator.liveControl.title')} />

      {/* Status Banner */}
      <div className={`rounded-lg p-4 mb-4 flex items-center justify-between gap-4 border ${
        exStatus === 'live' ? 'border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800' :
        exStatus === 'paused' ? 'border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800' :
        'border-border bg-muted/30'
      }`}>
        <div className="flex items-center gap-3">
          <Radio className={`h-5 w-5 ${exStatus === 'live' ? 'text-red-500 animate-pulse' : 'text-muted-foreground'}`} />
          <div>
            <p className="font-semibold text-foreground">TechWorld 2025</p>
            <p className="text-sm text-muted-foreground capitalize">Status: {exStatus}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {exStatus !== 'live' && exStatus !== 'ended' && (
            <Button size="sm" onClick={() => handleControl('start')}>
              <Play className="h-3.5 w-3.5 me-1.5" /> {t('moderator.liveControl.startExhibition')}
            </Button>
          )}
          {exStatus === 'live' && (
            <Button size="sm" variant="outline" onClick={() => handleControl('pause')}>
              <Pause className="h-3.5 w-3.5 me-1.5" /> {t('moderator.liveControl.pauseExhibition')}
            </Button>
          )}
          {exStatus !== 'ended' && (
            <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => handleControl('end')}>
              <StopCircle className="h-3.5 w-3.5 me-1.5" /> {t('moderator.liveControl.endExhibition')}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <StatCard title={t('moderator.liveControl.onlineNow')} value={onlineCount} icon={Users2} change="Live" changeType="up" />
        <StatCard title={t('moderator.liveControl.activeBooths')} value={activeBooths} icon={Store} />
        <StatCard title={t('moderator.liveControl.activeSessions')} value={activeSessions} icon={CalendarDays} />
      </div>

      {/* Live activity feed */}
      <SectionCard title="Live Activity Feed">
        <div className="space-y-2">
          {[
            { time: '11:32', event: 'Victor Visitor entered TechCorp booth', type: 'booth' },
            { time: '11:30', event: 'Quantum Computing session is now live', type: 'session' },
            { time: '11:28', event: 'James Park checked in', type: 'checkin' },
            { time: '11:25', event: 'Chat opened in Innovate Co. booth', type: 'chat' },
            { time: '11:20', event: 'New exhibitor approved: TechCorp Ltd.', type: 'approval' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-sm py-1.5 border-b border-border last:border-0">
              <span className="text-xs text-muted-foreground font-mono shrink-0 pt-0.5">{item.time}</span>
              <StatusBadge status={item.type === 'session' ? 'live' : item.type === 'approval' ? 'approved' : 'active'} />
              <span className="text-foreground flex-1">{item.event}</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </DashboardLayout>
  );
}
