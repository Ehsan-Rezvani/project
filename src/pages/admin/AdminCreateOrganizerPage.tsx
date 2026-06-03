import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, SectionCard } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface OrganizerForm {
  name: string;
  email: string;
  organization: string;
  phone: string;
}

export default function AdminCreateOrganizerPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState<OrganizerForm | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<OrganizerForm>();

  const onSubmit = async (data: OrganizerForm) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    setCreated(data);
    toast.success('Organizer account created successfully');
    reset();
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={t('admin.createOrganizer.title')}
        description={t('admin.createOrganizer.subtitle')}
      />

      <div className="max-w-xl">
        {created && (
          <div className="flex items-center gap-3 p-4 rounded-lg border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-900 mb-4">
            <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Organizer created: <span className="font-bold">{created.name}</span></p>
              <p className="text-xs text-muted-foreground">Credentials sent to {created.email}</p>
            </div>
          </div>
        )}

        <SectionCard title="Organizer Details">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label>{t('admin.createOrganizer.name')}</Label>
              <Input placeholder="Full Name" {...register('name', { required: t('common:errors.required') })} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>{t('admin.createOrganizer.email')}</Label>
              <Input type="email" placeholder="organizer@example.com"
                {...register('email', { required: t('common:errors.required') })} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>{t('admin.createOrganizer.organization')}</Label>
              <Input placeholder="Organization Name"
                {...register('organization', { required: t('common:errors.required') })} />
              {errors.organization && <p className="text-xs text-destructive">{errors.organization.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>{t('admin.createOrganizer.phone')}</Label>
              <Input placeholder="+1 234 567 8900" {...register('phone')} />
            </div>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin me-2" />}
              {t('admin.createOrganizer.submit')}
            </Button>
          </form>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}
