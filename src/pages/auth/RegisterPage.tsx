import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import AuthLayout from '@/layouts/AuthLayout';
import { useAuthStore, ROLE_DASHBOARDS } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { MOCK_USERS } from '@/services/mockData';
import type { UserRole } from '@/types/types';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  agree: boolean;
}

export default function RegisterPage() {
  const { t } = useTranslation(['auth', 'common']);
  const { setUser } = useAuthStore();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<RegisterForm>({
    defaultValues: { role: 'visitor' },
  });

  const onSubmit = async (data: RegisterForm) => {
    if (data.password !== data.confirmPassword) {
      toast.error(t('errors.passwordMismatch'));
      return;
    }
    setLoading(true);
    // Mock register — replace with real API
    await new Promise(r => setTimeout(r, 800));
    const newUser = {
      id: `u${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      status: 'active' as const,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    setLoading(false);
    navigate(ROLE_DASHBOARDS[data.role]);
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-lg p-6 md:p-8 shadow-sm">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-foreground">{t('register.title')}</h1>
            <p className="text-sm text-muted-foreground mt-1">{t('register.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">{t('register.name')}</Label>
              <Input id="name" placeholder="John Doe"
                {...register('name', { required: t('common:errors.required') })} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">{t('register.email')}</Label>
              <Input id="email" type="email" placeholder="you@example.com"
                {...register('email', { required: t('common:errors.required') })} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-password">{t('register.password')}</Label>
              <div className="relative">
                <Input id="reg-password" type={showPw ? 'text' : 'password'} placeholder="••••••••" className="pe-10"
                  {...register('password', { required: t('common:errors.required'), minLength: { value: 8, message: t('common:errors.minLength', { count: 8 }) } })} />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirm-password">{t('register.confirmPassword')}</Label>
              <Input id="confirm-password" type="password" placeholder="••••••••"
                {...register('confirmPassword', { required: t('common:errors.required') })} />
              {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label>{t('register.role')}</Label>
              <Select defaultValue="visitor" onValueChange={v => setValue('role', v as UserRole)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="visitor">{t('common:roles.visitor')}</SelectItem>
                  <SelectItem value="exhibitor">{t('common:roles.exhibitor')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-start gap-2">
              <Checkbox id="agree" className="mt-0.5" onCheckedChange={v => setValue('agree', !!v)} />
              <Label htmlFor="agree" className="text-sm font-normal cursor-pointer leading-snug">
                {t('register.agreeTerms')}
              </Label>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin me-2" />}
              {t('register.submit')}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-4">
            {t('register.hasAccount')}{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">{t('register.signIn')}</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
