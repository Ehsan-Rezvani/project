import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard } from '@/components/common/SharedUI';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_BOOTHS } from '@/services/mockData';
import { useAuthStore } from '@/store';

export default function ExhibitorBoothPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const { user } = useAuthStore();
  const booth = MOCK_BOOTHS.find(b => b.exhibitorId === user?.id) ?? MOCK_BOOTHS[0];
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(true);
  const [form, setForm] = useState({
    boothName: booth.company ?? '',
    description: booth.description ?? '',
    category: booth.category ?? '',
    tags: booth.tags.join(', '),
  });

  const save = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setLoading(false);
    toast.success('Booth updated successfully');
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={t('exhibitor.booth.title')}
        description={`Booth #${booth.boothNumber}`}
        actions={
          <Button size="sm" variant="outline" onClick={() => toast.info('Preview feature coming soon')}>
            <Eye className="h-4 w-4 me-1.5" /> {t('exhibitor.booth.preview')}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <SectionCard title="Booth Details">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>{t('exhibitor.booth.boothName')}</Label>
                <Input value={form.boothName} onChange={e => setForm(p => ({ ...p, boothName: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>{t('exhibitor.booth.description')}</Label>
                <Textarea rows={4} value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>{t('exhibitor.booth.category')}</Label>
                  <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
                    <SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger>
                    <SelectContent>
                      {['Artificial Intelligence', 'IoT', 'Healthcare', 'Finance', 'Energy'].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>{t('exhibitor.booth.tags')} (comma separated)</Label>
                  <Input value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} />
                </div>
              </div>
              <Button onClick={save} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin me-2" /> : <Save className="h-4 w-4 me-2" />}
                {t('common:actions.save')}
              </Button>
            </div>
          </SectionCard>
        </div>

        {/* Booth info sidebar */}
        <div className="space-y-4">
          <SectionCard title="Booth Status">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Booth Number</span>
                <span className="font-mono font-medium text-sm">#{booth.boothNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Size</span>
                <StatusBadge status={booth.size} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <StatusBadge status={booth.status} dot />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">{t('exhibitor.booth.visibility')}</p>
                  <p className="text-xs text-muted-foreground">Show booth in listings</p>
                </div>
                <Switch checked={visible} onCheckedChange={setVisible} />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Quick Stats">
            {[
              { label: 'Total Visitors', value: '142' },
              { label: 'Chat Requests', value: '28' },
              { label: 'Leads Collected', value: '14' },
              { label: 'Bookmarks', value: '37' },
            ].map(stat => (
              <div key={stat.label} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <span className="font-semibold text-foreground">{stat.value}</span>
              </div>
            ))}
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
