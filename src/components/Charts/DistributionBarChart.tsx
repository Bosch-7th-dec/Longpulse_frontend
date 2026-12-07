import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DistributionItem } from '../../types/logpulse';
import { EmptyState } from '../EmptyState';

interface DistributionBarChartProps {
  data: DistributionItem[] | null;
  color?: string;
  emptyTitle: string;
  emptyDescription: string;
  unitLabel?: string;
}

export function DistributionBarChart({
  data,
  color = '#0d9488',
  emptyTitle,
  emptyDescription,
  unitLabel = 'records',
}: DistributionBarChartProps) {
  if (!data || data.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        badge="Data Not Connected"
      />
    );
  }

  const chartData = data.slice(0, 8).map((item) => ({
    ...item,
    shortName:
      item.name.length > 26 ? `${item.name.slice(0, 24)}…` : item.name,
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 6, right: 20, left: 8, bottom: 6 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#cbd5e1' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="shortName"
            width={150}
            tick={{ fill: '#334155', fontSize: 11 }}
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
            formatter={(value: unknown, _name: unknown, props: { payload?: { name?: string; percentage?: number } }) => {
              const pct = props.payload?.percentage;
              const formatted = `${Number(value).toLocaleString()} ${unitLabel}${
                pct !== undefined ? ` (${pct}%)` : ''
              }`;
              return [formatted, props.payload?.name ?? 'Count'];
            }}
          />
          <Bar dataKey="count" fill={color} radius={[0, 5, 5, 0]} barSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
