import { useMemo, useRef, useState } from 'react';
import { Filter, Search, Upload } from 'lucide-react';
import { DataTable, type ColumnDef } from '../components/DataTable';
import type {
  DatasetConfig,
  DatasetId,
  LogRecord,
  LogSeverity,
} from '../types/logpulse';

interface LogExplorerProps {
  datasets: DatasetConfig[];
  selectedDatasetId: DatasetId;
  records: LogRecord[];
  initialSearchQuery: string;
  onUploadLogFile: (file: File) => void;
}

const SEVERITY_BADGES: Record<LogSeverity, string> = {
  INFO: 'bg-sky-50 text-sky-700 ring-sky-200',
  WARN: 'bg-amber-50 text-amber-700 ring-amber-200',
  ERROR: 'bg-orange-50 text-orange-700 ring-orange-200',
  FATAL: 'bg-rose-50 text-rose-700 ring-rose-200',
};

const PAGE_SIZE = 6;

export function LogExplorer({
  datasets,
  selectedDatasetId,
  records,
  initialSearchQuery,
  onUploadLogFile,
}: LogExplorerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchText, setSearchText] = useState(initialSearchQuery);
  const [datasetFilter, setDatasetFilter] = useState<DatasetId | 'all'>(
    selectedDatasetId
  );
  const [severityFilter, setSeverityFilter] = useState<LogSeverity | 'ALL'>(
    'ALL'
  );
  const [templateFilter, setTemplateFilter] = useState<string>('ALL');
  const [page, setPage] = useState(1);

  const availableTemplates = useMemo(() => {
    const subset =
      datasetFilter === 'all'
        ? records
        : records.filter((r) => r.datasetId === datasetFilter);
    return Array.from(new Set(subset.map((r) => r.templateId))).sort();
  }, [records, datasetFilter]);

  const filteredRecords = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return records.filter((rec) => {
      if (datasetFilter !== 'all' && rec.datasetId !== datasetFilter) {
        return false;
      }
      if (severityFilter !== 'ALL' && rec.severity !== severityFilter) {
        return false;
      }
      if (templateFilter !== 'ALL' && rec.templateId !== templateFilter) {
        return false;
      }
      if (q) {
        const matchesMessage = rec.message.toLowerCase().includes(q);
        const matchesComp = rec.component.toLowerCase().includes(q);
        const matchesTpl = rec.templateId.toLowerCase().includes(q);
        return matchesMessage || matchesComp || matchesTpl;
      }
      return true;
    });
  }, [records, datasetFilter, severityFilter, templateFilter, searchText]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedRecords = filteredRecords.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const columns: ColumnDef<LogRecord>[] = [
    {
      key: 'timestamp',
      header: 'Timestamp',
      className: 'whitespace-nowrap',
      render: (row) => (
        <span className="font-mono text-xs text-slate-600">{row.timestamp}</span>
      ),
    },
    {
      key: 'dataset',
      header: 'Dataset',
      className: 'whitespace-nowrap',
      render: (row) => (
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 uppercase">
          {row.datasetId}
        </span>
      ),
    },
    {
      key: 'severity',
      header: 'Severity',
      className: 'whitespace-nowrap',
      render: (row) => (
        <span
          className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${SEVERITY_BADGES[row.severity]
            }`}
        >
          {row.severity}
        </span>
      ),
    },
    {
      key: 'component',
      header: 'Service / Component',
      className: 'whitespace-nowrap',
      render: (row) => (
        <code className="text-xs text-slate-700">{row.component}</code>
      ),
    },
    {
      key: 'template',
      header: 'Template',
      className: 'whitespace-nowrap',
      render: (row) => (
        <span className="font-mono text-xs text-teal-700">{row.templateId}</span>
      ),
    },
    {
      key: 'message',
      header: 'Log Message',
      render: (row) => (
        <p className="max-w-xl font-mono text-xs leading-relaxed text-slate-800 break-words">
          {row.message}
        </p>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Sample / Uploaded Records Notice */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
          datasetFilter === 'uploaded'
            ? 'border-teal-200 bg-teal-50/70 text-teal-900'
            : 'border-amber-200 bg-amber-50/70 text-amber-900'
        }`}
      >
        <div>
          {datasetFilter === 'uploaded' ? (
            <>
              <span className="mr-2 rounded bg-teal-200/80 px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase">
                Uploaded .log File
              </span>
              Showing client-side parsed lines from your uploaded .log file.
            </>
          ) : (
            <>
              <span className="mr-2 rounded bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase">
                Sample Records (Demo)
              </span>
              Showing representative sample records only. Full 2,000-line log
              streams are not loaded until the backend log query API is
              connected.
            </>
          )}
        </div>

        <div>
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-400 hover:text-teal-700"
          >
            <Upload className="h-3.5 w-3.5 text-teal-600" />
            Upload .log file
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setPage(1);
              }}
              placeholder="Search message, component, template..."
              aria-label="Filter log messages"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <select
              aria-label="Filter by dataset"
              value={datasetFilter}
              onChange={(e) => {
                setDatasetFilter(e.target.value as DatasetId | 'all');
                setTemplateFilter('ALL');
                setPage(1);
              }}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-8 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
            >
              <option value="all">All Datasets</option>
              {datasets.map((ds) => (
                <option key={ds.id} value={ds.id}>
                  Dataset: {ds.name}
                </option>
              ))}
            </select>
          </div>

          <select
            aria-label="Filter by severity"
            value={severityFilter}
            onChange={(e) => {
              setSeverityFilter(e.target.value as LogSeverity | 'ALL');
              setPage(1);
            }}
            className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
          >
            <option value="ALL">All Severities</option>
            <option value="INFO">INFO</option>
            <option value="WARN">WARN</option>
            <option value="ERROR">ERROR</option>
            <option value="FATAL">FATAL</option>
          </select>

          <select
            aria-label="Filter by template"
            value={templateFilter}
            onChange={(e) => {
              setTemplateFilter(e.target.value);
              setPage(1);
            }}
            className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
          >
            <option value="ALL">All Event Templates</option>
            {availableTemplates.map((tpl) => (
              <option key={tpl} value={tpl}>
                Template: {tpl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Log Table */}
      <DataTable
        columns={columns}
        data={paginatedRecords}
        rowKey={(row) => row.id}
        emptyTitle="No matching sample records"
        emptyDescription="Try clearing the search query or changing the dataset, severity, or template filter."
      />

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>
          Showing {paginatedRecords.length} of {filteredRecords.length} sample
          records
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-2 font-medium">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
