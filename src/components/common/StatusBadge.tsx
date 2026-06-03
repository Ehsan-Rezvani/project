import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ExhibitionStatus, ExhibitorApplication } from '@/types/types';

type StatusVariant = 'active' | 'inactive' | 'pending' | 'approved' | 'rejected' |
  'draft' | 'published' | 'ongoing' | 'completed' | 'live' | 'offline' | 'scheduled' |
  'available' | 'assigned' | 'standard' | 'vip' | 'physical' | 'virtual' | 'hybrid' |
  'small' | 'medium' | 'large';

const STATUS_STYLES: Record<string, string> = {
  active:    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  inactive:  'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  pending:   'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  approved:  'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  rejected:  'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  draft:     'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  published: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  ongoing:   'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  completed: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  live:      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  offline:   'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  available: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  assigned:  'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  standard:  'bg-secondary text-secondary-foreground',
  vip:       'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  physical:  'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  virtual:   'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
  hybrid:    'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
  small:     'bg-secondary text-secondary-foreground',
  medium:    'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  large:     'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
};

interface StatusBadgeProps {
  status: StatusVariant | string;
  label?: string;
  dot?: boolean;
  className?: string;
}

export function StatusBadge({ status, label, dot, className }: StatusBadgeProps) {
  const { t } = useTranslation();
  const style = STATUS_STYLES[status] ?? 'bg-secondary text-secondary-foreground';
  const displayLabel = label ?? t(`status.${status}`, { defaultValue: status });

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium',
      style, className
    )}>
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full shrink-0',
          status === 'live' || status === 'ongoing' || status === 'active' || status === 'approved'
            ? 'bg-current animate-pulse' : 'bg-current opacity-60'
        )} />
      )}
      {displayLabel}
    </span>
  );
}
