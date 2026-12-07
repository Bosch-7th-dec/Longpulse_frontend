import { useMemo, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { About } from './pages/About';
import { AnomalyDetection } from './pages/AnomalyDetection';
import { DatasetExplorer } from './pages/DatasetExplorer';
import { LogExplorer } from './pages/LogExplorer';
import { ModelInsights } from './pages/ModelInsights';
import { Overview } from './pages/Overview';
import { logPulseApi } from './services/api';
import type { DatasetId, NavPageId } from './types/logpulse';
import { parseLogFile, type ParsedLogFileResult } from './utils/logParser';

const PAGE_TITLES: Record<NavPageId, string> = {
  overview: 'Overview',
  'dataset-explorer': 'Dataset Explorer',
  'anomaly-detection': 'Anomaly Detection',
  'log-explorer': 'Log Explorer',
  'model-insights': 'Model Insights',
  about: 'About Project',
};

export function App() {
  const [selectedDatasetId, setSelectedDatasetId] =
    useState<DatasetId>('openstack');
  const [activePage, setActivePage] = useState<NavPageId>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topbarSearch, setTopbarSearch] = useState('');
  const [searchTrigger, setSearchTrigger] = useState(0);
  const [uploadedLogData, setUploadedLogData] =
    useState<ParsedLogFileResult | null>(null);

  const builtinDatasets = logPulseApi.getDatasets();

  const datasets = useMemo(
    () =>
      uploadedLogData
        ? [...builtinDatasets, uploadedLogData.dataset]
        : builtinDatasets,
    [builtinDatasets, uploadedLogData]
  );

  const selectedDataset =
    selectedDatasetId === 'uploaded' && uploadedLogData
      ? uploadedLogData.dataset
      : logPulseApi.getDatasetById(
          selectedDatasetId === 'uploaded' ? 'openstack' : selectedDatasetId
        );

  const anomalySummary =
    selectedDatasetId === 'uploaded' && uploadedLogData
      ? uploadedLogData.anomalySummary
      : logPulseApi.getAnomalySummary(
          selectedDatasetId === 'uploaded' ? 'openstack' : selectedDatasetId
        );

  const allLogs = useMemo(() => {
    const samples = logPulseApi.getSampleLogs();
    return uploadedLogData
      ? [...uploadedLogData.records, ...samples]
      : samples;
  }, [uploadedLogData]);

  const handleUploadLogFile = async (file: File) => {
    const content = await file.text();
    const parsed = parseLogFile(file.name, content);
    setUploadedLogData(parsed);
    setSelectedDatasetId('uploaded');
  };

  const handleSearchSubmit = () => {
    setActivePage('log-explorer');
    setSearchTrigger((prev) => prev + 1);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          pageTitle={PAGE_TITLES[activePage]}
          datasets={datasets}
          selectedDataset={selectedDataset}
          onSelectDataset={setSelectedDatasetId}
          onUploadLogFile={handleUploadLogFile}
          searchQuery={topbarSearch}
          onSearchChange={setTopbarSearch}
          onSearchSubmit={handleSearchSubmit}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {activePage === 'overview' && (
            <Overview
              dataset={selectedDataset}
              anomalySummary={anomalySummary}
            />
          )}

          {activePage === 'dataset-explorer' && (
            <DatasetExplorer
              datasets={datasets}
              selectedDataset={selectedDataset}
              onSelectDataset={setSelectedDatasetId}
              onUploadLogFile={handleUploadLogFile}
            />
          )}

          {activePage === 'anomaly-detection' && (
            <AnomalyDetection
              dataset={selectedDataset}
              anomalySummary={anomalySummary}
            />
          )}

          {activePage === 'log-explorer' && (
            <LogExplorer
              key={`${selectedDatasetId}-${uploadedLogData?.dataset.name ?? 'none'}-${searchTrigger}`}
              datasets={datasets}
              selectedDatasetId={selectedDatasetId}
              records={allLogs}
              initialSearchQuery={topbarSearch}
              onUploadLogFile={handleUploadLogFile}
            />
          )}

          {activePage === 'model-insights' && (
            <ModelInsights
              datasets={datasets}
              selectedDataset={selectedDataset}
            />
          )}

          {activePage === 'about' && <About datasets={datasets} />}
        </main>
      </div>
    </div>
  );
}

export default App;
