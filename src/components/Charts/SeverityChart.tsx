import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DatasetConfig, LogSeverity } from '../../types/logpulse';

interface SeverityChartProps {
  dataset: DatasetConfig;
}

const SEVERITY_COLORS: Record<LogSeverity, string> = {
  INFO: '#0ea5e9',
  WARN: '#f59e0b',
  ERROR: '#f97316',
  FATAL: '#e11d48',
};

export function SeverityChart({ dataset }: SeverityChartProps) {
  const levels: LogSeverity[] = ['INFO', 'WARN', 'ERROR', 'FATAL'];

  const reportedData = levels
    .filter((lvl) => dataset.severities[lvl].count !== null)
    .map((lvl) => ({
      severity: lvl,
      count: dataset.severities[lvl].count as number,
    }));

  const unreportedLevels = levels.filter(
    (lvl) => dataset.severities[lvl].count === null
  );

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={reportedData}
            margin={{ top: 12, right: 16, left: 0, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="severity"
              tick={{ fill: '#475569', fontSize: 12 }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: '#f1f5f9' }}
              contentStyle={{
                borderRadius: '0.5rem',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
              }}
              formatter={(value: unknown) => [
                `${Number(value).toLocaleString()} lines`,
                'Count',
              ]}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={56}>
              {reportedData.map((entry) => (
                <Cell
                  key={entry.severity}
                  fill={SEVERITY_COLORS[entry.severity as LogSeverity]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {unreportedLevels.length > 0 && (
        <div className="mt-3 rounded-lg border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs text-amber-800">
          <span className="font-semibold">Note on omitted bars: </span>
          {unreportedLevels
            .map((lvl) => `${lvl} (${dataset.severities[lvl].statusLabel})`)
            .join(' • ')}
          . Missing counts are not zero.
        </div>
      )}
    </div>
  );
}
