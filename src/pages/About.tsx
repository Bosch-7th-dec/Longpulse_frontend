import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Database,
  Layers,
} from 'lucide-react';
import type { DatasetConfig } from '../types/logpulse';

interface AboutProps {
  datasets: DatasetConfig[];
}

const PIPELINE_STEPS = [
  { step: '1', title: 'Log Input', desc: 'Ingests raw BGL, OpenStack, and HDFS log samples.' },
  { step: '2', title: 'Feature Extraction', desc: 'Computes shared and dataset-specific window features.' },
  { step: '3', title: 'Anomaly Detection', desc: 'Scores windows via Isolation Forest + Spike Detector.' },
  { step: '4', title: 'SHAP Explanation', desc: 'Attributes feature contributions to anomaly scores.' },
  { step: '5', title: 'Dashboard UI', desc: 'Visualizes dataset metrics, logs, and model limits.' },
];

export function About({ datasets }: AboutProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-200">
          Hackathon Project Overview
        </span>
        <h2 className="mt-3 text-xl font-semibold text-slate-900">
          LogPulse – Predictive Incident Intelligence
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Problem
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Large systems generate huge amounts of logs, making it difficult
              to manually identify unusual behavior and possible operational
              issues.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Solution
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              LogPulse analyzes system logs, identifies unusual patterns, and
              presents supporting evidence and transparent limitations through
              an interactive dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Analytical Pipeline */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-4 w-4 text-teal-600" />
          <h3 className="text-sm font-semibold text-slate-900">
            Current Analytical Pipeline
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {PIPELINE_STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex items-stretch gap-2">
              <div className="flex-1 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-[11px] font-bold text-teal-700 uppercase">
                  Step {item.step}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  {item.title}
                </div>
                <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
              </div>
              {idx < PIPELINE_STEPS.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 shrink-0 self-center text-slate-400 md:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Datasets & Capabilities */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Currently Implemented Capabilities
            </h3>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
            <li>
              • Multi-dataset inspection for 2,000-line samples of{' '}
              {datasets.map((d) => d.name).join(', ')}.
            </li>
            <li>
              • Per-source Isolation Forest + Statistical Spike Detector scoring
              design with dataset-specific thresholds.
            </li>
            <li>
              • SHAP-based feature attribution design for anomaly window
              explanations.
            </li>
            <li>
              • Interactive frontend dashboard with dataset switching, severity
              charts, sample log filtering, and transparent metric reporting.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-900">
              Planned Future Capabilities (Not Yet Implemented)
            </h3>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
            <li>• Automated root-cause analysis across incident windows.</li>
            <li>• Cross-service correlation across distributed subsystems.</li>
            <li>• Interactive AI incident advisor for operator remediation.</li>
            <li>• Live streaming log ingestion and real-time alerting.</li>
            <li>
              • Full backend API connection serving scored anomaly result files
              and SHAP values directly to the dashboard.
            </li>
          </ul>
        </section>
      </div>

      {/* Supported Datasets */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="mb-3 flex items-center gap-2">
          <Database className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold text-slate-900">
            Supported Datasets
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {datasets.map((ds) => (
            <div
              key={ds.id}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <div className="text-sm font-semibold text-slate-900">
                {ds.name}
              </div>
              <div className="text-xs text-slate-600">{ds.shortDescription}</div>
              <div className="mt-2 text-[11px] font-medium text-slate-500">
                {ds.totalLogLines.toLocaleString()} lines •{' '}
                {ds.distinctTemplates} templates
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
