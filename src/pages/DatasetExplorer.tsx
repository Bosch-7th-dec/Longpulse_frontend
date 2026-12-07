import { useRef } from 'react';
import { CheckCircle2, Database, Upload, XCircle } from 'lucide-react';
import { DataTable, type ColumnDef } from '../components/DataTable';
import type { DatasetConfig, DistributionItem } from '../types/logpulse';

interface DatasetExplorerProps {
  datasets: DatasetConfig[];
  selectedDataset: DatasetConfig;
  onSelectDataset: (id: DatasetConfig['id']) => void;
  onUploadLogFile: (file: File) => void;
}

export function DatasetExplorer({
  datasets,
  selectedDataset,
  onSelectDataset,
  onUploadLogFile,
}: DatasetExplorerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const comparisonColumns: ColumnDef<DatasetConfig>[] = [
    {
      key: 'name',
      header: 'Dataset',
      render: (ds) => (
        <button
          type="button"
          onClick={() => onSelectDataset(ds.id)}
          className={`font-semibold hover:underline ${
            ds.id === selectedDataset.id ? 'text-teal-700' : 'text-slate-900'
          }`}
        >
          {ds.name}
          {ds.id === selectedDataset.id && (
            <span className="ml-2 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700">
              Active
            </span>
          )}
        </button>
      ),
    },
    {
      key: 'description',
      header: 'Domain',
      render: (ds) => ds.shortDescription,
    },
    {
      key: 'lines',
      header: 'Log Lines',
      render: (ds) => ds.totalLogLines.toLocaleString(),
    },
    {
      key: 'templates',
      header: 'Distinct Templates',
      render: (ds) => ds.distinctTemplates.toLocaleString(),
    },
    {
      key: 'info',
      header: 'INFO',
      render: (ds) => ds.severities.INFO.count?.toLocaleString() ?? 'N/A',
    },
    {
      key: 'warn',
      header: 'WARN',
      render: (ds) => ds.severities.WARN.count?.toLocaleString() ?? 'N/A',
    },
    {
      key: 'error',
      header: 'ERROR',
      render: (ds) =>
        ds.severities.ERROR.count !== null ? (
          ds.severities.ERROR.count.toLocaleString()
        ) : (
          <span className="text-xs text-slate-400">
            {ds.severities.ERROR.statusLabel}
          </span>
        ),
    },
    {
      key: 'fatal',
      header: 'FATAL',
      render: (ds) =>
        ds.severities.FATAL.count !== null ? (
          ds.severities.FATAL.count.toLocaleString()
        ) : (
          <span className="text-xs text-slate-400">
            {ds.severities.FATAL.statusLabel}
          </span>
        ),
    },
    {
      key: 'labels',
      header: 'Labels Available',
      render: (ds) =>
        ds.labelsAvailable ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Yes ({ds.alertLines} alerts)
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <XCircle className="h-3.5 w-3.5 text-slate-400" />
            No
          </span>
        ),
    },
  ];

  const componentColumns: ColumnDef<DistributionItem>[] = [
    {
      key: 'component',
      header: 'Component',
      render: (row) => (
        <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
          {row.name}
        </code>
      ),
    },
    {
      key: 'count',
      header: 'Log Count',
      render: (row) => row.count.toLocaleString(),
    },
    {
      key: 'share',
      header: 'Share',
      render: (row) =>
        row.percentage !== undefined ? `${row.percentage}%` : '—',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Dataset Comparison Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Dataset Comparison (2,000-Line Sample Datasets)
            </h2>
            <p className="text-xs text-slate-500">
              Verified summary counts across BGL, OpenStack, and HDFS. Click any dataset name to switch active view.
            </p>
          </div>
          <div className="flex items-center gap-2">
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-100"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload .log File
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              <Database className="h-3.5 w-3.5 text-teal-600" />
              {datasets.length} Sources
            </span>
          </div>
        </div>

        <DataTable
          columns={comparisonColumns}
          data={datasets}
          rowKey={(ds) => ds.id}
        />
      </section>

      {/* Selected Dataset Profile */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h3 className="text-sm font-semibold text-slate-900">
            {selectedDataset.name} — Dataset Notes & Scope
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {selectedDataset.shortDescription} ({selectedDataset.sampleBadge})
          </p>

          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            {selectedDataset.metadataNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h3 className="text-sm font-semibold text-slate-900">
            {selectedDataset.name} — Engineered Specific Features
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Domain-specific signals extracted alongside shared window features
          </p>

          <div className="mt-4 space-y-2.5">
            {selectedDataset.specificFeatures.map((feat) => (
              <div
                key={feat.name}
                className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5"
              >
                <div className="text-xs font-semibold text-slate-800">
                  {feat.name}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {feat.description}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Component table when verified data exists */}
      {selectedDataset.componentDistribution && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-900">
              {selectedDataset.name} — Verified Component Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              All 2,000 records in the OpenStack sample originate from Nova components
            </p>
          </div>
          <DataTable
            columns={componentColumns}
            data={selectedDataset.componentDistribution}
            rowKey={(row) => row.name}
          />
        </section>
      )}
    </div>
  );
}
