import { AlertCircle } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  badge?: string;
}

export function EmptyState({ title, description, badge }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/70 text-slate-500">
        <AlertCircle className="h-5 w-5" />
      </div>
      {badge && (
        <span className="mt-3 rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-slate-600 uppercase">
          {badge}
        </span>
      )}
      <h4 className="mt-2 text-sm font-semibold text-slate-800">{title}</h4>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}
