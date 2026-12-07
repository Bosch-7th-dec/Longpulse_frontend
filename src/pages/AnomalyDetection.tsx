import {
  Activity,
  AlertTriangle,
  Gauge,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { MetricCard } from '../components/MetricCard';
import type { AnomalyDetectionSummary, DatasetConfig } from '../types/logpulse';

interface AnomalyDetectionProps {
  dataset: DatasetConfig;
  anomalySummary: AnomalyDetectionSummary;
}

export function AnomalyDetection({
  dataset,
  anomalySummary,
}: AnomalyDetectionProps) {
  return (
    <div className="space-y-6">
      {/* Top Status Banner */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-slate-900">
                Anomaly Detection — {dataset.name}
              </h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {dataset.sampleBadge}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Algorithm:{' '}
              <span className="font-medium text-slate-900">
                {anomalySummary.algorithm}
              </span>
            </p>
          </div>
          <div className="rounded-lg border border-teal-200 bg-teal-50/70 px-4 py-2 text-right">
            <div className="text-[11px] font-semibold text-teal-700 uppercase">
              Active Threshold
            </div>
            <div className="text-xl font-bold text-teal-900">
              {anomalySummary.threshold}
            </div>
          </div>
        </div>
      </div>

      {/* Key Anomaly Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Detection Threshold"
          value={anomalySummary.threshold}
          subtext={`Configured for ${dataset.name} (0–1 scale)`}
          icon={SlidersHorizontal}
          tone="teal"
        />
        <MetricCard
          label="Anomaly Score"
          value={
            anomalySummary.connected &&
            anomalySummary.latestAnomalyScore !== null
              ? anomalySummary.latestAnomalyScore.toFixed(3)
              : 'Not connected'
          }
          subtext="Average of Forest & Spike ranks"
          icon={Gauge}
          unavailable={!anomalySummary.connected}
        />
        <MetricCard
          label="Flagged Windows"
          value={
            anomalySummary.connected && anomalySummary.flaggedWindows !== null
              ? anomalySummary.flaggedWindows
              : 'Not connected'
          }
          subtext="Windows exceeding threshold"
          icon={ShieldAlert}
          unavailable={!anomalySummary.connected}
        />
        <MetricCard
          label="Anomaly Category / Severity"
          value={anomalySummary.connected ? 'Available' : 'Not connected'}
          subtext="Requires scored window output"
          icon={Layers}
          unavailable={!anomalySummary.connected}
        />
      </div>

      {/* Anomaly Evidence & Empty State */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Flagged Windows & Anomaly Evidence
            </h3>
            <p className="text-xs text-slate-500">
              Window-level scores, severity categories, and supporting evidence
            </p>
          </div>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {anomalySummary.connected ? 'Connected' : 'Backend Not Connected'}
          </span>
        </div>

        <EmptyState
          title="Anomaly Results Not Connected Yet"
          description={anomalySummary.emptyStateReason}
          badge="Awaiting Anomaly Output Files"
        />
      </section>

      {/* Algorithm Explanation & Model Performance Limitations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* How the Detection Score Works */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-teal-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              How the Detection Approach Works
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            LogPulse combines two complementary signals into a normalized score
            ranging from <span className="font-semibold">0 to 1</span>:
          </p>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700">
            <li className="rounded-lg bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">
                1. Isolation Forest:
              </span>{' '}
              Detects unusual multivariate patterns across window-level log
              features.
            </li>
            <li className="rounded-lg bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">
                2. Statistical Spike Detector:
              </span>{' '}
              Identifies unusual changes in error rate, warning rate, and event
              rate.
            </li>
            <li className="rounded-lg bg-teal-50/70 p-3 text-teal-900">
              <span className="font-semibold">Final Anomaly Score:</span>{' '}
              Computed as the average of the{' '}
              <span className="font-semibold">Forest rank</span> and the{' '}
              <span className="font-semibold">Spike detector rank</span>.
              Windows above the dataset threshold ({anomalySummary.threshold})
              are flagged.
            </li>
          </ul>
        </section>

        {/* Transparent Model Performance & Limitations */}
        <section className="rounded-xl border border-amber-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Model Performance & Limitations ({dataset.name})
            </h3>
          </div>

          {dataset.evaluation ? (
            <div className="mt-3 space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-medium text-slate-500">
                    Test Precision
                  </div>
                  <div className="mt-1 text-lg font-semibold text-slate-900">
                    {dataset.evaluation.precision}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-medium text-slate-500">
                    Test Recall
                  </div>
                  <div className="mt-1 text-lg font-semibold text-slate-900">
                    {dataset.evaluation.recall}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-medium text-slate-500">
                    Test F1
                  </div>
                  <div className="mt-1 text-lg font-semibold text-slate-900">
                    {dataset.evaluation.f1}
                  </div>
                </div>
                <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3">
                  <div className="text-[11px] font-medium text-rose-700">
                    False Positive Rate
                  </div>
                  <div className="mt-1 text-lg font-semibold text-rose-900">
                    {dataset.evaluation.falsePositiveRate}
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                <p className="font-semibold">Important Limitations:</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4">
                  <li>
                    BGL is the only dataset with ground-truth labels (
                    {dataset.alertLines} alert lines).
                  </li>
                  <li>
                    The current model misses its stated performance targets.
                  </li>
                  <li>
                    The system has not demonstrated reliable early-warning
                    ability.
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
                <p className="font-semibold">
                  No Ground-Truth Accuracy Measurements for {dataset.name}
                </p>
                <p className="mt-1">
                  {dataset.name} has no ground-truth failure labels. Accuracy,
                  precision, recall, and F1 score cannot be measured and are
                  intentionally omitted.
                </p>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600">
                <li>
                  • Only BGL includes ground-truth labels (test precision,
                  recall, and F1 of 0.485; FPR of 0.198).
                </li>
                <li>
                  • The current detection pipeline misses its stated performance
                  targets and has not demonstrated reliable early-warning
                  ability.
                </li>
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
