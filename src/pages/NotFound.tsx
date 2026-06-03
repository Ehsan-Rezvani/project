import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center">
      <SearchX className="h-16 w-16 text-muted-foreground/30 mb-6" />
      <h1 className="text-6xl font-black text-foreground mb-2">404</h1>
      <p className="text-xl font-semibold text-foreground mb-2">{t('errors.notFound')}</p>
      <p className="text-sm text-muted-foreground mb-8 max-w-xs text-pretty">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Button asChild>
        <Link to="/home">
          <Home className="h-4 w-4 me-2" /> {t('errors.goHome')}
        </Link>
      </Button>
    </div>
  );
}

