import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Sun, Moon, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useLangStore, useAuthStore } from '@/store';
import { useTheme } from '@/components/common/ThemeProvider';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { ROLE_DASHBOARDS } from '@/store';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const { t, i18n } = useTranslation();
  const { setLanguage, language } = useLangStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLangChange = (lang: 'en' | 'fa') => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const navLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.exhibitions'), to: '/exhibitions' },
    { label: t('nav.sessions'), to: '/sessions' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary shrink-0">
            <span className="w-7 h-7 rounded-md bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">E</span>
            <span className="hidden sm:inline">{t('appName')}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Globe className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleLangChange('en')}>
                  <span className={language === 'en' ? 'font-semibold' : ''}>English</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLangChange('fa')}>
                  <span className={language === 'fa' ? 'font-semibold' : ''}>فارسی</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {isAuthenticated && user ? (
              <>
                <Button asChild size="sm" variant="outline" className="hidden md:flex gap-1.5">
                  <Link to={ROLE_DASHBOARDS[user.role]}>
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    {t('nav.dashboard')}
                  </Link>
                </Button>
                <Button size="sm" variant="ghost" className="hidden md:flex gap-1.5 text-muted-foreground"
                  onClick={() => { logout(); navigate('/login'); }}>
                  <LogOut className="h-3.5 w-3.5" />
                  {t('nav.logout')}
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="sm" variant="ghost" className="hidden md:flex">
                  <Link to="/login">{t('nav.login')}</Link>
                </Button>
                <Button asChild size="sm" className="hidden md:flex">
                  <Link to="/register">{t('nav.register')}</Link>
                </Button>
              </>
            )}

            <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground"
              onClick={() => setMobileMenuOpen(v => !v)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted">
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border flex gap-2">
              {isAuthenticated && user ? (
                <>
                  <Button asChild size="sm" variant="outline" className="flex-1">
                    <Link to={ROLE_DASHBOARDS[user.role]} onClick={() => setMobileMenuOpen(false)}>
                      {t('nav.dashboard')}
                    </Link>
                  </Button>
                  <Button size="sm" variant="ghost" className="flex-1"
                    onClick={() => { logout(); navigate('/login'); setMobileMenuOpen(false); }}>
                    {t('nav.logout')}
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild size="sm" variant="outline" className="flex-1">
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>{t('nav.login')}</Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1">
                    <Link to="/register" onClick={() => setMobileMenuOpen(false)}>{t('nav.register')}</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="font-semibold text-foreground mb-1">{t('appName')}</p>
          <p>{t('tagline')}</p>
          <p className="mt-3">© 2025 {t('appName')}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
