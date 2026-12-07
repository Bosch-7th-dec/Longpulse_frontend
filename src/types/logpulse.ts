export type DatasetId = 'openstack' | 'hdfs' | 'bgl' | 'uploaded';

export type NavPageId =
  | 'overview'
  | 'dataset-explorer'
  | 'anomaly-detection'
  | 'log-explorer'
  | 'model-insights'
  | 'about';

export type LogSeverity = 'INFO' | 'WARN' | 'ERROR' | 'FATAL';

export interface SeverityMetric {
  count: number | null;
  statusLabel: string;
}

export interface DistributionItem {
  name: string;
  count: number;
  percentage?: number;
}

export interface ModelEvaluationMetrics {
  precision: number;
  recall: number;
  f1: number;
  falsePositiveRate: number;
  meetsTargets: boolean;
  notes: string;
}

export interface AnomalyWindowResult {
  windowId: string;
  sequenceIndex: number;
  anomalyScore: number;
  forestRank: number;
  spikeRank: number;
  flagged: boolean;
  category: string;
  evidence: string;
}

export interface AnomalyDetectionSummary {
  connected: boolean;
  algorithm: string;
  threshold: number;
  flaggedWindows: number | null;
  latestAnomalyScore: number | null;
  windows: AnomalyWindowResult[];
  emptyStateReason: string;
}

export interface LogRecord {
  id: string;
  datasetId: DatasetId;
  timestamp: string;
  severity: LogSeverity;
  component: string;
  templateId: string;
  message: string;
  isSample: boolean;
}

export interface DatasetConfig {
  id: DatasetId;
  name: string;
  shortDescription: string;
  sampleBadge: string;
  totalLogLines: number;
  distinctTemplates: number;
  severities: {
    INFO: SeverityMetric;
    WARN: SeverityMetric;
    ERROR: SeverityMetric;
    FATAL: SeverityMetric;
  };
  labelsAvailable: boolean;
  alertLines: number | null;
  labelNote: string;
  anomalyThreshold: number;
  evaluation: ModelEvaluationMetrics | null;
  specificFeatures: {
    name: string;
    description: string;
  }[];
  eventDistribution: DistributionItem[] | null;
  componentDistribution: DistributionItem[] | null;
  metadataNotes: string[];
  dataSourceStatus: 'partial-verified' | 'summary-only' | 'uploaded';
}
