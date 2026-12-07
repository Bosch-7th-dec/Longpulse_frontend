import {
  AlertOctagon,
  AlertTriangle,
  FileText,
  Flame,
  Info,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { AnomalyScoreChart } from '../components/Charts/AnomalyScoreChart';
import { DistributionBarChart } from '../components/Charts/DistributionBarChart';
import { SeverityChart } from '../components/Charts/SeverityChart';
import { MetricCard } from '../components/MetricCard';
import type { AnomalyDetectionSummary, DatasetConfig } from '../types/logpulse';

interface OverviewProps {
  dataset: DatasetConfig;
  anomalySummary: AnomalyDetectionSummary;
}

export function Overview({ dataset, anomalySummary }: OverviewProps) {
  const { severities } = dataset;

  return (
    <div className="space-y-6">
      {/* Dataset Context Banner */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-slate-900">
              {dataset.name} Dataset Overview
            </h2>
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 ring-1 ring-teal-200">
              {dataset.sampleBadge}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${
                dataset.labelsAvailable
                  ? 'bg-sky-50 text-sky-700 ring-sky-200'
                  : 'bg-amber-50 text-amber-700 ring-amber-200'
              }`}
            >
              {dataset.labelsAvailable
                ? `Ground-truth labels: Yes (${dataset.alertLines} alert lines)`
                : 'Ground-truth labels: No'}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            {dataset.shortDescription} — {dataset.labelNote}
          </p>
        </div>
        <div className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-right">
          <div className="text-[11px] font-medium text-slate-500 uppercase">
            Detection Threshold
          </div>
          <div className="text-lg font-semibold text-slate-900">
            {dataset.anomalyThreshold}
          </div>
        </div>
      </div>

      {/* Summary Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        <MetricCard
          label="Total Log Lines"
          value={dataset.totalLogLines.toLocaleString()}
          subtext={dataset.sampleBadge}
          icon={FileText}
          tone="blue"
        />
        <MetricCard
          label="Unique Templates"
          value={dataset.distinctTemplates.toLocaleString()}
          subtext="Distinct event templates"
          icon={Layers}
          tone="teal"
        />
        <MetricCard
          label="INFO Events"
          value={severities.INFO.count?.toLocaleString() ?? 'N/A'}
          subtext={severities.INFO.statusLabel}
          icon={Info}
          tone="blue"
        />
        <MetricCard
          label="WARNING Events"
          value={severities.WARN.count?.toLocaleString() ?? 'N/A'}
          subtext={severities.WARN.statusLabel}
          icon={AlertTriangle}
          tone="amber"
        />
        <MetricCard
          label="ERROR Events"
          value={
            severities.ERROR.count !== null
              ? severities.ERROR.count.toLocaleString()
              : severities.ERROR.statusLabel
          }
          subtext={
            severities.ERROR.count !== null
              ? severities.ERROR.statusLabel
              : 'Not available as zero'
          }
          icon={AlertOctagon}
          tone="rose"
          unavailable={severities.ERROR.count === null}
        />
        <MetricCard
          label="FATAL Events"
          value={
            severities.FATAL.count !== null
              ? severities.FATAL.count.toLocaleString()
              : severities.FATAL.statusLabel
          }
          subtext={
            severities.FATAL.count !== null
              ? severities.FATAL.statusLabel
              : 'Not available as zero'
          }
          icon={Flame}
          tone="rose"
          unavailable={severities.FATAL.count === null}
        />
        <MetricCard
          label="Flagged Windows"
          value={
            anomalySummary.connected && anomalySummary.flaggedWindows !== null
              ? anomalySummary.flaggedWindows
              : 'Not connected'
          }
          subtext="Awaiting anomaly output"
          icon={ShieldAlert}
          unavailable={!anomalySummary.connected}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Severity Distribution */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Log Severity Distribution
              </h3>
              <p className="text-xs text-slate-500">
                Reported severity counts for the {dataset.name} 2,000-line sample
              </p>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
              Verified Sample
            </span>
          </div>
          <SeverityChart dataset={dataset} />
        </section>

        {/* 2. Event / Template Distribution */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Event / Template Distribution
              </h3>
              <p className="text-xs text-slate-500">
                {dataset.eventDistribution
                  ? 'Verified event categories from Milestone 1 analysis'
                  : `${dataset.distinctTemplates} distinct templates in sample`}
              </p>
            </div>
            {dataset.eventDistribution && (
              <span className="rounded-md bg-teal-50 px-2 py-1 text-[11px] font-medium text-teal-700">
                Verified Data
              </span>
            )}
          </div>
          <DistributionBarChart
            data={dataset.eventDistribution}
            color="#0d9488"
            emptyTitle={`${dataset.name} Event Breakdown Unavailable`}
            emptyDescription={`Summary metrics confirm ${dataset.distinctTemplates} distinct templates in the 2,000-line ${dataset.name} sample, but per-template distribution data is not connected yet.`}
          />
        </section>

        {/* 3. Service or Component Distribution */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Service / Component Distribution
              </h3>
              <p className="text-xs text-slate-500">
                {dataset.componentDistribution
                  ? 'Active Nova components in OpenStack_2k.log'
                  : `Component breakdown for ${dataset.name}`}
              </p>
            </div>
            {dataset.componentDistribution && (
              <span className="rounded-md bg-sky-50 px-2 py-1 text-[11px] font-medium text-sky-700">
                Nova Only
              </span>
            )}
          </div>
          <DistributionBarChart
            data={dataset.componentDistribution}
            color="#0284c7"
            emptyTitle={`${dataset.name} Component Breakdown Unavailable`}
            emptyDescription={`Per-component log counts for ${dataset.name} have not been connected to the frontend yet.`}
          />
        </section>

        {/* 4. Anomaly Score Over Window Sequence */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Anomaly Score Over Window Sequence
              </h3>
              <p className="text-xs text-slate-500">
                Threshold: {anomalySummary.threshold} ({anomalySummary.algorithm})
              </p>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
              {anomalySummary.connected ? 'Model Output' : 'Not Connected'}
            </span>
          </div>
          <AnomalyScoreChart summary={anomalySummary} />
        </section>
      </div>
    </div>
  );
}
