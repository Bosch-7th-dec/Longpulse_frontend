import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AnomalyDetectionSummary } from '../../types/logpulse';
import { EmptyState } from '../EmptyState';

interface AnomalyScoreChartProps {
  summary: AnomalyDetectionSummary;
}

export function AnomalyScoreChart({ summary }: AnomalyScoreChartProps) {
  if (!summary.connected || summary.windows.length === 0) {
    return (
      <EmptyState
        title="Anomaly Score Time-Series Not Connected"
        description={summary.emptyStateReason}
        badge="Awaiting Model Output"
      />
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={summary.windows}
          margin={{ top: 12, right: 16, left: 0, bottom: 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="windowId"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#cbd5e1' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 1]}
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '0.5rem',
              border: '1px solid #e2e8f0',
              fontSize: '12px',
            }}
          />
          <ReferenceLine
            y={summary.threshold}
            stroke="#e11d48"
            strokeDasharray="4 4"
            label={{
              value: `Threshold (${summary.threshold})`,
              position: 'insideTopRight',
              fill: '#e11d48',
              fontSize: 11,
            }}
          />
          <Area
            type="monotone"
            dataKey="anomalyScore"
            stroke="#0d9488"
            fill="#99f6e4"
            fillOpacity={0.35}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
