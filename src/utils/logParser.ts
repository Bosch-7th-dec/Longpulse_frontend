import type {
  AnomalyDetectionSummary,
  DatasetConfig,
  DistributionItem,
  LogRecord,
  LogSeverity,
} from '../types/logpulse';

const TIMESTAMP_REGEX =
  /\b(\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}:\d{2}(?:[.,]\d+)?|\d{2}\/\d{2}\/\d{2,4}\s+\d{2}:\d{2}:\d{2})\b/;
const SEVERITY_REGEX = /\b(INFO|WARN|WARNING|ERROR|ERR|FATAL|CRITICAL)\b/i;
const OPENSTACK_COMPONENT_REGEX =
  /\b(INFO|WARN|WARNING|ERROR|FATAL|CRITICAL)\s+([a-zA-Z0-9_.$:-]+)\s+\[/i;

function normalizeSeverity(raw: string | undefined): LogSeverity {
  const upper = (raw ?? 'INFO').toUpperCase();
  if (upper === 'WARN' || upper === 'WARNING') return 'WARN';
  if (upper === 'ERROR' || upper === 'ERR') return 'ERROR';
  if (upper === 'FATAL' || upper === 'CRITICAL') return 'FATAL';
  return 'INFO';
}

function normalizeTemplate(message: string): string {
  return message
    .replace(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
      '<UUID>'
    )
    .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, '<IP>')
    .replace(/\b0x[0-9a-f]+\b/gi, '<HEX>')
    .replace(/\b\d+(?:\.\d+)?\b/g, '<NUM>')
    .trim();
}

export interface ParsedLogFileResult {
  dataset: DatasetConfig;
  anomalySummary: AnomalyDetectionSummary;
  records: LogRecord[];
}

/**
 * Parses a user-uploaded .log file client-side to extract severity counts,
 * component frequencies, approximate template count, and searchable log records.
 */
export function parseLogFile(
  fileName: string,
  content: string
): ParsedLogFileResult {
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.trim().length > 0);

  const severityCounts: Record<LogSeverity, number> = {
    INFO: 0,
    WARN: 0,
    ERROR: 0,
    FATAL: 0,
  };

  const templateMap = new Map<string, string>();
  const componentCounts = new Map<string, number>();
  const records: LogRecord[] = [];
  const maxRecords = 5000;

  lines.forEach((line, idx) => {
    const tsMatch = line.match(TIMESTAMP_REGEX);
    const sevMatch = line.match(SEVERITY_REGEX);
    const compMatch = line.match(OPENSTACK_COMPONENT_REGEX);

    const severity = normalizeSeverity(sevMatch?.[1]);
    severityCounts[severity] += 1;

    const component = compMatch?.[2] ?? 'log-stream';
    componentCounts.set(component, (componentCounts.get(component) ?? 0) + 1);

    const normalized = normalizeTemplate(line);
    if (!templateMap.has(normalized)) {
      templateMap.set(
        normalized,
        `UP-T${String(templateMap.size + 1).padStart(2, '0')}`
      );
    }
    const templateId = templateMap.get(normalized)!;

    if (records.length < maxRecords) {
      records.push({
        id: `up-${idx + 1}`,
        datasetId: 'uploaded',
        timestamp: tsMatch?.[1] ?? `Line ${idx + 1}`,
        severity,
        component,
        templateId,
        message: line,
        isSample: false,
      });
    }
  });

  const total = lines.length;
  const componentDistribution: DistributionItem[] = Array.from(
    componentCounts.entries()
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({
      name,
      count,
      percentage: total > 0 ? Number(((count / total) * 100).toFixed(2)) : 0,
    }));

  const dataset: DatasetConfig = {
    id: 'uploaded',
    name: fileName,
    shortDescription: 'User-uploaded .log file',
    sampleBadge: `Uploaded .log (${total.toLocaleString()} lines)`,
    totalLogLines: total,
    distinctTemplates: templateMap.size,
    severities: {
      INFO: { count: severityCounts.INFO, statusLabel: 'Observed in file' },
      WARN: { count: severityCounts.WARN, statusLabel: 'Observed in file' },
      ERROR: { count: severityCounts.ERROR, statusLabel: 'Observed in file' },
      FATAL: { count: severityCounts.FATAL, statusLabel: 'Observed in file' },
    },
    labelsAvailable: false,
    alertLines: null,
    labelNote:
      'User-uploaded .log file parsed in browser. No ground-truth labels or backend anomaly scores are available.',
    anomalyThreshold: 0.85,
    evaluation: null,
    specificFeatures: [
      {
        name: 'Client-side regex parsing',
        description:
          'Extracts timestamps, severity keywords, and normalized templates directly in the browser.',
      },
      {
        name: 'Backend scoring required',
        description:
          'Upload to the Python/backend pipeline is needed for Isolation Forest + Spike Detector scoring.',
      },
    ],
    eventDistribution: null,
    componentDistribution:
      componentDistribution.length > 0 ? componentDistribution : null,
    metadataNotes: [
      `Parsed ${total.toLocaleString()} non-empty lines from "${fileName}" client-side.`,
      `Detected ${templateMap.size.toLocaleString()} normalized template patterns.`,
      lines.length > maxRecords
        ? `Log Explorer displays the first ${maxRecords.toLocaleString()} lines for browser performance.`
        : 'All parsed lines are available in Log Explorer.',
    ],
    dataSourceStatus: 'uploaded',
  };

  const anomalySummary: AnomalyDetectionSummary = {
    connected: false,
    algorithm: 'Per-source Isolation Forest + Statistical Spike Detector',
    threshold: 0.85,
    flaggedWindows: null,
    latestAnomalyScore: null,
    windows: [],
    emptyStateReason: `Anomaly detection has not been executed on "${fileName}". Connect the backend scoring API to run Isolation Forest and Statistical Spike Detector on uploaded .log files.`,
  };

  return { dataset, anomalySummary, records };
}

