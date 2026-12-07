import { useRef } from 'react';
import { Menu, Search, Upload, User } from 'lucide-react';
import type { DatasetConfig, DatasetId } from '../types/logpulse';
import { DatasetSelector } from './DatasetSelector';

interface TopbarProps {
  pageTitle: string;
  datasets: DatasetConfig[];
  selectedDataset: DatasetConfig;
  onSelectDataset: (id: DatasetId) => void;
  onUploadLogFile: (file: File) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onOpenMobileMenu: () => void;
}

export function Topbar({
  pageTitle,
  datasets,
  selectedDataset,
  onSelectDataset,
  onUploadLogFile,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenMobileMenu,
}: TopbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <DatasetSelector
          datasets={datasets}
          selectedId={selectedDataset.id}
          onChange={onSelectDataset}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept=".log"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUploadLogFile(file);
              e.target.value = '';
            }
          }}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-50 px-3 text-xs font-semibold text-teal-700 shadow-2xs transition-colors hover:bg-teal-100"
          title="Upload a .log file for client-side inspection"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>Upload .log</span>
        </button>

        {/* Dataset Status Indicator */}
        <div
          className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 md:flex"
          title={selectedDataset.labelNote}
        >
          <span
            className={`h-2 w-2 rounded-full ${selectedDataset.labelsAvailable ? 'bg-teal-500' : 'bg-amber-500'
              }`}
          />
          <span>
            {selectedDataset.sampleBadge}
            {' • '}
            {selectedDataset.labelsAvailable ? 'Labels: Yes' : 'Labels: No'}
          </span>
        </div>

        {/* Search Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="relative hidden sm:block"
        >
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search logs..."
            aria-label="Search logs"
            className="h-9 w-44 rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-8 text-sm text-slate-800 placeholder:text-slate-400 focus:w-56 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:outline-none lg:w-52"
          />
        </form>

        {/* Visual-only Profile Icon */}
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600"
          title="Analyst Profile (Visual Only)"
        >
          <User className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
