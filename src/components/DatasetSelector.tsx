import { ChevronDown, Database } from 'lucide-react';
import type { DatasetConfig, DatasetId } from '../types/logpulse';

interface DatasetSelectorProps {
  datasets: DatasetConfig[];
  selectedId: DatasetId;
  onChange: (id: DatasetId) => void;
}

export function DatasetSelector({
  datasets,
  selectedId,
  onChange,
}: DatasetSelectorProps) {
  return (
    <div className="relative flex items-center">
      <Database className="pointer-events-none absolute left-3 h-4 w-4 text-teal-600" />
      <select
        aria-label="Select dataset"
        value={selectedId}
        onChange={(e) => onChange(e.target.value as DatasetId)}
        className="h-9 appearance-none rounded-lg border border-slate-200 bg-white pr-8 pl-9 text-sm font-medium text-slate-800 shadow-2xs transition-colors hover:border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
      >
        {datasets.map((ds) => (
          <option key={ds.id} value={ds.id}>
            {ds.name} ({ds.shortDescription})
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-400" />
    </div>
  );
}
