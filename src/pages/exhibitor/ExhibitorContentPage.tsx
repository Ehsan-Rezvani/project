import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, FileImage, FileVideo, FileText, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard, EmptyState } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import { MOCK_BOOTH_CONTENT } from '@/services/mockData';
import type { BoothContent } from '@/types/types';
import { cn } from '@/lib/utils';

const TYPE_ICONS: Record<string, React.ElementType> = {
  image: FileImage,
  video: FileVideo,
  document: FileText,
};

export default function ExhibitorContentPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [content, setContent] = useState<BoothContent[]>(MOCK_BOOTH_CONTENT.slice(0, 5));
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const mockUpload = (name: string, type: 'image' | 'video' | 'document') => {
    const newItem: BoothContent = {
      id: `bc${Date.now()}`,
      boothId: 'b1',
      name,
      type,
      url: type === 'image' ? 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80' : '',
      size: `${(Math.random() * 2 + 0.1).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString(),
    };
    setContent(prev => [newItem, ...prev]);
    toast.success(`${name} uploaded`);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    Array.from(e.dataTransfer.files).forEach(f => {
      const type = f.type.startsWith('image') ? 'image' : f.type.startsWith('video') ? 'video' : 'document';
      mockUpload(f.name, type);
    });
  };

  const deleteItem = (id: string) => {
    setContent(prev => prev.filter(c => c.id !== id));
    toast.info('Content removed');
  };

  return (
    <DashboardLayout>
      <PageHeader title={t('exhibitor.content.title')} description={`${content.length} files uploaded`} />

      {/* Upload zone */}
      <SectionCard className="mb-4">
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={cn(
            'border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition-colors',
            dragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/30'
          )}
        >
          <Upload className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
          <p className="font-medium text-foreground">{t('exhibitor.content.dropZone')}</p>
          <p className="text-sm text-muted-foreground mt-1">{t('exhibitor.content.supportedFormats')}</p>
          <Button size="sm" variant="outline" className="mt-3" onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}>
            <Plus className="h-3.5 w-3.5 me-1.5" /> {t('exhibitor.content.upload')}
          </Button>
          <input ref={fileRef} type="file" multiple accept="image/*,video/*,.pdf,.pptx,.docx" className="hidden"
            onChange={e => {
              Array.from(e.target.files ?? []).forEach(f => {
                const type = f.type.startsWith('image') ? 'image' : f.type.startsWith('video') ? 'video' : 'document';
                mockUpload(f.name, type);
              });
            }}
          />
        </div>
      </SectionCard>

      {/* Content grid */}
      {content.length === 0 ? (
        <EmptyState icon={Upload} title="No content yet" description="Upload images, videos, or documents for your booth." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {content.map(item => {
            const Icon = TYPE_ICONS[item.type] ?? FileText;
            return (
              <div key={item.id} className="rounded-lg border border-border bg-card overflow-hidden group">
                {item.type === 'image' && item.url ? (
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    <Icon className="h-10 w-10 text-muted-foreground/30" />
                  </div>
                )}
                <div className="p-3 flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.size} · {item.type}</p>
                  </div>
                  <button onClick={() => deleteItem(item.id)}
                    className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
