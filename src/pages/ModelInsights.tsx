import { AlertCircle, Cpu, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { SHARED_MODEL_FEATURES } from '../data/datasets';
import type { DatasetConfig } from '../types/logpulse';

interface ModelInsightsProps {
  datasets: DatasetConfig[];
  selectedDataset: DatasetConfig;
}

export function ModelInsights({
  datasets,
  selectedDataset,
}: ModelInsightsProps) {
  return (
    <div className="space-y-6">
      {/* Algorithms */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Detection & Explainability Architecture
          </h2>
          <p className="text-xs text-slate-500">
            Core algorithms used in the LogPulse anomaly scoring pipeline
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Cpu className="h-4 w-4 text-teal-600" />
              Isolation Forest
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Per-source unsupervised tree-ensemble model that isolates
              unusual multivariate feature combinations across log windows.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <TrendingUp className="h-4 w-4 text-sky-600" />
              Statistical Spike Detector
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Tracks sudden shifts in error rate, warning rate, and event rate,
              ranking windows by statistical deviation. Combined with Forest
              rank to form a 0–1 score.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              SHAP Explanations
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              SHAP (SHapley Additive exPlanations) attributes how much each input
              feature pushed an anomaly score higher or lower for a flagged
              window.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <span className="font-semibold">Interpretability Caveat:</span>{' '}
            SHAP explanations highlight which engineered features contributed
            most to the model’s anomaly score, but{' '}
            <span className="font-semibold">
              SHAP explanations do not automatically prove the root cause
            </span>{' '}
            of an incident.
          </p>
        </div>
      </section>

      {/* Shared Features */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-4 w-4 text-teal-600" />
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Shared Window Features (All Datasets)
            </h3>
            <p className="text-xs text-slate-500">
              Extracted uniformly across BGL, OpenStack, and HDFS
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SHARED_MODEL_FEATURES.map((feature) => (
            <div
              key={feature.name}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5"
            >
              <div className="text-xs font-semibold text-slate-900">
                {feature.name}
              </div>
              <p className="mt-1 text-xs text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dataset-Specific Features */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-900">
            Dataset-Specific Features
          </h3>
          <p className="text-xs text-slate-500">
            Tailored features capturing domain telemetry for each log source
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {datasets.map((ds) => {
            const isSelected = ds.id === selectedDataset.id;
            return (
              <div
                key={ds.id}
                className={`rounded-xl border p-4 ${
                  isSelected
                    ? 'border-teal-300 bg-teal-50/30 ring-1 ring-teal-200'
                    : 'border-slate-200 bg-slate-50/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-slate-900">
                    {ds.name}
                  </h4>
                  {isSelected && (
                    <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
                      Selected
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Threshold: {ds.anomalyThreshold}
                </p>

                <ul className="mt-3 space-y-2">
                  {ds.specificFeatures.map((feat) => (
                    <li
                      key={feat.name}
                      className="rounded-lg border border-slate-200/80 bg-white px-3 py-2"
                    >
                      <div className="text-xs font-medium text-slate-800">
                        {feat.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {feat.description}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
