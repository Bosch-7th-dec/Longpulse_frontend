import type { ComponentType } from 'react';

type Tone = 'neutral' | 'teal' | 'blue' | 'amber' | 'rose' | 'muted';

interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: ComponentType<{ className?: string }>;
  tone?: Tone;
  unavailable?: boolean;
}

const TONE_CLASSES: Record<Tone, string> = {
  neutral: 'bg-slate-100 text-slate-700',
  teal: 'bg-teal-50 text-teal-700',
  blue: 'bg-sky-50 text-sky-700',
  amber: 'bg-amber-50 text-amber-700',
  rose: 'bg-rose-50 text-rose-700',
  muted: 'bg-slate-100 text-slate-400',
};

export function MetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  tone = 'neutral',
  unavailable = false,
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-slate-300">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p
            className={`mt-1.5 tracking-tight ${
              unavailable
                ? 'text-sm font-semibold text-slate-500'
                : 'text-2xl font-semibold text-slate-900'
            }`}
          >
            {value}
          </p>
        </div>
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            unavailable ? TONE_CLASSES.muted : TONE_CLASSES[tone]
          }`}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
      {subtext && (
        <p className="mt-2 truncate text-xs text-slate-500" title={subtext}>
          {subtext}
        </p>
      )}
    </div>
  );
}
