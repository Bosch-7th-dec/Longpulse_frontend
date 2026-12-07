import {
  ANOMALY_RESULTS_BY_DATASET,
  DATASETS,
  DATASET_LIST,
  SAMPLE_LOG_RECORDS,
  type BuiltinDatasetId,
} from '../data/datasets';
import type {
  AnomalyDetectionSummary,
  DatasetConfig,
  LogRecord,
} from '../types/logpulse';

/**
 * Service layer for LogPulse data retrieval.
 * Currently backed by local verified dataset summaries and clearly marked sample records.
 * Replace these functions with fetch() calls when the backend API is connected.
 */
export const logPulseApi = {
  getDatasets(): DatasetConfig[] {
    return DATASET_LIST;
  },

  getDatasetById(id: BuiltinDatasetId): DatasetConfig {
    return DATASETS[id];
  },

  getAnomalySummary(id: BuiltinDatasetId): AnomalyDetectionSummary {
    return ANOMALY_RESULTS_BY_DATASET[id];
  },

  getSampleLogs(id?: BuiltinDatasetId): LogRecord[] {
    if (!id) return SAMPLE_LOG_RECORDS;
    return SAMPLE_LOG_RECORDS.filter((record) => record.datasetId === id);
  },
};
