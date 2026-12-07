import type {
  AnomalyDetectionSummary,
  DatasetConfig,
  DatasetId,
  LogRecord,
} from '../types/logpulse';

export const SHARED_MODEL_FEATURES = [
  {
    name: 'Event rate',
    description: 'Total log events observed per analysis window.',
  },
  {
    name: 'Error rate',
    description: 'Proportion of ERROR-level events within the window.',
  },
  {
    name: 'Warning rate',
    description: 'Proportion of WARN / WARNING-level events within the window.',
  },
  {
    name: 'Unique templates per line',
    description: 'Ratio of distinct log templates to total lines in the window.',
  },
  {
    name: 'Template entropy',
    description: 'Shannon entropy of template frequencies measuring log diversity.',
  },
  {
    name: 'Never-seen template rate',
    description: 'Share of events matching templates unseen in prior baseline windows.',
  },
  {
    name: 'Rare template rate',
    description: 'Share of events matching low-frequency templates.',
  },
  {
    name: 'Burstiness',
    description: 'Degree to which events cluster tightly in short time intervals.',
  },
  {
    name: 'Event gap statistics (mean, std, max)',
    description: 'Mean, standard deviation, and maximum inter-event time gaps.',
  },
];

export type BuiltinDatasetId = Exclude<DatasetId, 'uploaded'>;

export const DATASETS: Record<BuiltinDatasetId, DatasetConfig> = {
  bgl: {
    id: 'bgl',
    name: 'BGL',
    shortDescription: 'Supercomputer system logs',
    sampleBadge: '2,000-line sample dataset',
    totalLogLines: 2000,
    distinctTemplates: 120,
    severities: {
      INFO: { count: 1597, statusLabel: 'Reported' },
      WARN: { count: 8, statusLabel: 'Reported' },
      ERROR: { count: 48, statusLabel: 'Reported' },
      FATAL: { count: 347, statusLabel: 'Reported' },
    },
    labelsAvailable: true,
    alertLines: 143,
    labelNote: 'Ground-truth labels available (143 alert lines in 2,000-line sample).',
    anomalyThreshold: 0.77,
    evaluation: {
      precision: 0.485,
      recall: 0.485,
      f1: 0.485,
      falsePositiveRate: 0.198,
      meetsTargets: false,
      notes:
        'Current test metrics miss stated performance targets. Reliable early-warning ability has not been demonstrated.',
    },
    specificFeatures: [
      {
        name: 'FATAL rate',
        description: 'Proportion of FATAL-severity supercomputer events per window.',
      },
      {
        name: 'Never-seen ERROR/FATAL rate',
        description: 'Rate of previously unseen ERROR or FATAL templates.',
      },
      {
        name: 'Distinct nodes per line',
        description: 'Normalized count of unique compute nodes emitting logs.',
      },
      {
        name: 'Number of components',
        description: 'Count of distinct BGL hardware/software subsystems active.',
      },
    ],
    eventDistribution: null,
    componentDistribution: null,
    metadataNotes: [
      'Contains 2,000 sampled log lines across 120 distinct event templates.',
      'Only dataset with ground-truth alert labels (143 alert lines).',
      'Detailed per-template and per-component breakdown files are not connected to the frontend yet.',
    ],
    dataSourceStatus: 'summary-only',
  },
  openstack: {
    id: 'openstack',
    name: 'OpenStack',
    shortDescription: 'Cloud infrastructure logs',
    sampleBadge: '2,000-line sample dataset',
    totalLogLines: 2000,
    distinctTemplates: 43,
    severities: {
      INFO: { count: 1969, statusLabel: 'Reported' },
      WARN: { count: 31, statusLabel: 'Reported' },
      ERROR: { count: null, statusLabel: 'Not separately reported' },
      FATAL: { count: null, statusLabel: 'Not reported' },
    },
    labelsAvailable: false,
    alertLines: null,
    labelNote:
      'No ground-truth labels available. Accuracy, precision, recall, and F1 cannot be measured.',
    anomalyThreshold: 0.867,
    evaluation: null,
    specificFeatures: [
      {
        name: 'Requests',
        description: 'Volume of tracked OpenStack API/compute request IDs.',
      },
      {
        name: 'Latency mean, p95 and maximum',
        description: 'WSGI HTTP request response time summary statistics.',
      },
      {
        name: 'HTTP 4xx/5xx rate',
        description: 'Fraction of HTTP API calls returning client or server errors.',
      },
      {
        name: 'Slowest VM build/spawn',
        description: 'Maximum observed VM lifecycle build or spawn duration.',
      },
      {
        name: 'Distinct entities',
        description: 'Count of unique VM instances, hosts, or request contexts.',
      },
    ],
    eventDistribution: [
      { name: 'HTTP API Success (2xx)', count: 976, percentage: 48.8 },
      { name: 'VM Lifecycle & Duration', count: 324, percentage: 16.2 },
      { name: 'Image Cache & Base File', count: 306, percentage: 15.3 },
      { name: 'Resource Claim & Host Audit', count: 235, percentage: 11.75 },
      { name: 'Other Compute Sync / Info', count: 44, percentage: 2.2 },
      { name: 'HTTP API Error (404)', count: 41, percentage: 2.05 },
      { name: 'Warning Event', count: 31, percentage: 1.55 },
      { name: 'Network VIF External Event', count: 22, percentage: 1.1 },
      { name: 'HTTP Exception (No Instances)', count: 21, percentage: 1.05 },
    ],
    componentDistribution: [
      { name: 'nova.osapi_compute.wsgi.server', count: 809, percentage: 40.45 },
      { name: 'nova.virt.libvirt.imagecache', count: 336, percentage: 16.8 },
      { name: 'nova.compute.manager', count: 262, percentage: 13.1 },
      { name: 'nova.metadata.wsgi.server', count: 208, percentage: 10.4 },
      { name: 'nova.compute.claims', count: 168, percentage: 8.4 },
      { name: 'nova.virt.libvirt.driver', count: 107, percentage: 5.35 },
      { name: 'nova.compute.resource_tracker', count: 60, percentage: 3.0 },
      { name: 'nova.api.openstack.compute.server_external_events', count: 22, percentage: 1.1 },
      { name: 'nova.api.openstack.wsgi', count: 21, percentage: 1.05 },
      { name: 'nova.scheduler.host_manager', count: 7, percentage: 0.35 },
    ],
    metadataNotes: [
      '2,000-line sample exclusively covers Nova daemons (nova-api, nova-compute, nova-scheduler).',
      'ERROR is not separately reported and FATAL is not reported in the model summary.',
      'No ground-truth failure labels are present in OpenStack_2k.log.',
    ],
    dataSourceStatus: 'partial-verified',
  },
  hdfs: {
    id: 'hdfs',
    name: 'HDFS',
    shortDescription: 'Distributed file system logs',
    sampleBadge: '2,000-line sample dataset',
    totalLogLines: 2000,
    distinctTemplates: 14,
    severities: {
      INFO: { count: 1920, statusLabel: 'Reported' },
      WARN: { count: 80, statusLabel: 'Reported' },
      ERROR: { count: null, statusLabel: 'Not separately reported' },
      FATAL: { count: null, statusLabel: 'Not reported' },
    },
    labelsAvailable: false,
    alertLines: null,
    labelNote:
      'No ground-truth labels available. Accuracy, precision, recall, and F1 cannot be measured.',
    anomalyThreshold: 0.895,
    evaluation: null,
    specificFeatures: [
      {
        name: 'Replication lines',
        description: 'Log lines recording HDFS block replication operations.',
      },
      {
        name: 'Delete lines',
        description: 'Log lines recording HDFS block deletion events.',
      },
      {
        name: 'Exception lines',
        description: 'Log lines containing Java/HDFS exception traces or messages.',
      },
      {
        name: 'Mean block size',
        description: 'Average size of blocks referenced in the analysis window.',
      },
      {
        name: 'Small-block rate',
        description: 'Proportion of block transfers below expected block size.',
      },
      {
        name: 'Distinct blocks',
        description: 'Count of unique blk_* identifiers observed in the window.',
      },
    ],
    eventDistribution: null,
    componentDistribution: null,
    metadataNotes: [
      'Contains 2,000 sampled log lines across 14 distinct event templates.',
      'ERROR is not separately reported and FATAL is not reported in the model summary.',
      'Detailed per-template and per-component breakdown files are not connected to the frontend yet.',
    ],
    dataSourceStatus: 'summary-only',
  },
};

export const DATASET_LIST: DatasetConfig[] = [
  DATASETS.openstack,
  DATASETS.hdfs,
  DATASETS.bgl,
];

export const ANOMALY_RESULTS_BY_DATASET: Record<
  BuiltinDatasetId,
  AnomalyDetectionSummary
> = {
  bgl: {
    connected: false,
    algorithm: 'Per-source Isolation Forest + Statistical Spike Detector',
    threshold: 0.77,
    flaggedWindows: null,
    latestAnomalyScore: null,
    windows: [],
    emptyStateReason:
      'Window-level anomaly result files for BGL are not connected yet. Connect the backend scoring output to inspect flagged windows, per-window scores, and SHAP evidence.',
  },
  openstack: {
    connected: false,
    algorithm: 'Per-source Isolation Forest + Statistical Spike Detector',
    threshold: 0.867,
    flaggedWindows: null,
    latestAnomalyScore: null,
    windows: [],
    emptyStateReason:
      'Window-level anomaly result files for OpenStack are not connected yet. Connect the backend scoring output to inspect flagged windows, per-window scores, and SHAP evidence.',
  },
  hdfs: {
    connected: false,
    algorithm: 'Per-source Isolation Forest + Statistical Spike Detector',
    threshold: 0.895,
    flaggedWindows: null,
    latestAnomalyScore: null,
    windows: [],
    emptyStateReason:
      'Window-level anomaly result files for HDFS are not connected yet. Connect the backend scoring output to inspect flagged windows, per-window scores, and SHAP evidence.',
  },
};

// Clearly labeled sample records for Log Explorer demonstration.
export const SAMPLE_LOG_RECORDS: LogRecord[] = [
  {
    id: 'os-1',
    datasetId: 'openstack',
    timestamp: '2017-05-16 00:00:00.008',
    severity: 'INFO',
    component: 'nova.osapi_compute.wsgi.server',
    templateId: 'OS-T01',
    message:
      '10.11.10.1 "GET /v2/54fadb412c4e40cdbaed9335e4c35a9e/servers/detail HTTP/1.1" status: 200 len: 1893 time: 0.2477829',
    isSample: true,
  },
  {
    id: 'os-2',
    datasetId: 'openstack',
    timestamp: '2017-05-16 00:00:04.500',
    severity: 'INFO',
    component: 'nova.compute.manager',
    templateId: 'OS-T07',
    message: '[instance: b9000564-fe1a-409b-b8cc-1e88b294cd1d] VM Started (Lifecycle Event)',
    isSample: true,
  },
  {
    id: 'os-3',
    datasetId: 'openstack',
    timestamp: '2017-05-16 00:00:20.345',
    severity: 'WARN',
    component: 'nova.virt.libvirt.imagecache',
    templateId: 'OS-T19',
    message:
      'Unknown base file: /var/lib/nova/instances/_base/a489c868f0c37da93b76227c91bb03908ac0e742',
    isSample: true,
  },
  {
    id: 'os-4',
    datasetId: 'openstack',
    timestamp: '2017-05-16 00:00:21.067',
    severity: 'INFO',
    component: 'nova.api.openstack.wsgi',
    templateId: 'OS-T24',
    message: 'HTTP exception thrown: No instances found for any event',
    isSample: true,
  },
  {
    id: 'os-5',
    datasetId: 'openstack',
    timestamp: '2017-05-16 00:00:57.129',
    severity: 'INFO',
    component: 'nova.scheduler.host_manager',
    templateId: 'OS-T31',
    message:
      "Successfully synced instances from host 'cp-1.slowvm1.tcloud-pg0.utah.cloudlab.us'.",
    isSample: true,
  },
  {
    id: 'hdfs-1',
    datasetId: 'hdfs',
    timestamp: 'Sample Timestamp (HDFS_2k)',
    severity: 'INFO',
    component: 'dfs.DataNode$DataXceiver',
    templateId: 'HDFS-T01',
    message: 'Sample record: Receiving block blk_-1608999687919862906 src: /10.250.19.102:54106 dest: /10.250.19.102:50010',
    isSample: true,
  },
  {
    id: 'hdfs-2',
    datasetId: 'hdfs',
    timestamp: 'Sample Timestamp (HDFS_2k)',
    severity: 'INFO',
    component: 'dfs.FSNamesystem',
    templateId: 'HDFS-T04',
    message: 'Sample record: BLOCK* NameSystem.allocateBlock: /user/root/rand/_temporary/_task_200811092030_0001_m_000590_0/part-00590',
    isSample: true,
  },
  {
    id: 'hdfs-3',
    datasetId: 'hdfs',
    timestamp: 'Sample Timestamp (HDFS_2k)',
    severity: 'WARN',
    component: 'dfs.DataNode$DataXceiver',
    templateId: 'HDFS-T11',
    message: 'Sample record: Exception in receiveBlock or block transfer warning (illustrative sample structure)',
    isSample: true,
  },
  {
    id: 'bgl-1',
    datasetId: 'bgl',
    timestamp: 'Sample Timestamp (BGL_2k)',
    severity: 'INFO',
    component: 'KERNEL',
    templateId: 'BGL-T01',
    message: 'Sample record: instruction cache parity error corrected on compute node (illustrative sample)',
    isSample: true,
  },
  {
    id: 'bgl-2',
    datasetId: 'bgl',
    timestamp: 'Sample Timestamp (BGL_2k)',
    severity: 'WARN',
    component: 'APP',
    templateId: 'BGL-T18',
    message: 'Sample record: node communication timeout warning (illustrative sample)',
    isSample: true,
  },
  {
    id: 'bgl-3',
    datasetId: 'bgl',
    timestamp: 'Sample Timestamp (BGL_2k)',
    severity: 'ERROR',
    component: 'KERNEL',
    templateId: 'BGL-T42',
    message: 'Sample record: machine check interrupt error detected on node (illustrative sample)',
    isSample: true,
  },
  {
    id: 'bgl-4',
    datasetId: 'bgl',
    timestamp: 'Sample Timestamp (BGL_2k)',
    severity: 'FATAL',
    component: 'KERNEL',
    templateId: 'BGL-T89',
    message: 'Sample record: data TLB error interrupt / fatal node halt (illustrative sample)',
    isSample: true,
  },
];
