# LogPulse – Predictive Incident Intelligence (Frontend)

Frontend dashboard for **LogPulse – Predictive Incident Intelligence**, built with React, Vite, TypeScript, Tailwind CSS, Recharts, and Lucide React.

## Features

- **Multi-dataset switching** across 2,000-line sample datasets: **OpenStack**, **HDFS**, and **BGL**.
- **Overview**: Summary metric cards, interactive log severity distribution, OpenStack event/component distributions, and honest empty states where backend outputs are not yet connected.
- **Dataset Explorer**: Side-by-side comparison of dataset statistics, label availability, and domain-specific features.
- **Anomaly Detection**: Per-source Isolation Forest + Statistical Spike Detector details, dataset thresholds, and transparent reporting of BGL test performance and model limitations.
- **Log Explorer**: Searchable, filterable, paginated table of clearly labeled sample log records.
- **Model Insights**: Algorithms (Isolation Forest, Statistical Spike Detector, SHAP), shared features, and dataset-specific features.
- **About Project**: Problem, solution, analytical pipeline, and clear separation of implemented vs. planned capabilities.

## Installation & Running

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
