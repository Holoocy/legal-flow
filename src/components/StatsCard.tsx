import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconColor?: string;
}

export function StatsCard({ title, value, change, changeType = 'neutral', icon: Icon, iconColor = 'bg-indigo-100 text-indigo-600' }: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center', iconColor)}>
          <Icon className="w-6 h-6" />
        </div>
        {change && (
          <span
            className={cn(
              'text-sm px-2 py-1 rounded-full',
              changeType === 'positive' && 'bg-green-100 text-green-700',
              changeType === 'negative' && 'bg-red-100 text-red-700',
              changeType === 'neutral' && 'bg-slate-100 text-slate-700'
            )}
          >
            {change}
          </span>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-slate-600 text-sm">{title}</p>
        <p className="text-slate-900 text-3xl">{value}</p>
      </div>
    </div>
  );
}
