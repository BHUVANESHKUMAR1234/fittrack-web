import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { WORKOUT_TYPE_COLORS, WORKOUT_TYPE_LABELS } from '@/utils/helpers';

// ── Monthly bar chart ─────────────────────────────────────────────────────────
interface WeeklyChartProps { data: Record<string, number>; }

export function WeeklyChart({ data }: WeeklyChartProps) {
  const chartData = Object.entries(data).map(([month, count]) => ({
    month: month.slice(5), // "2024-03" → "03"
    workouts: count,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: 12 }}
          cursor={{ fill: '#f3f4f6' }}
        />
        <Bar dataKey="workouts" fill="#16a34a" radius={[4, 4, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ── Workout type pie chart ────────────────────────────────────────────────────
interface WorkoutTypeChartProps { data: Record<string, number>; }

export function WorkoutTypeChart({ data }: WorkoutTypeChartProps) {
  const chartData = Object.entries(data).map(([type, count]) => ({
    name: WORKOUT_TYPE_LABELS[type] ?? type,
    value: count,
    color: WORKOUT_TYPE_COLORS[type] ?? '#6b7280',
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="45%"
          innerRadius={55}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: 12 }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

// ── Macro bar chart ───────────────────────────────────────────────────────────
interface MacroChartProps {
  protein: number;
  carbs: number;
  fat: number;
}

export function MacroChart({ protein, carbs, fat }: MacroChartProps) {
  const total = protein + carbs + fat || 1;
  const data = [
    { name: 'Protein', value: Math.round((protein / total) * 100), fill: '#3b82f6' },
    { name: 'Carbs', value: Math.round((carbs / total) * 100), fill: '#f59e0b' },
    { name: 'Fat', value: Math.round((fat / total) * 100), fill: '#ef4444' },
  ];

  return (
    <div className="space-y-2">
      {data.map(({ name, value, fill }) => (
        <div key={name}>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">{name}</span>
            <span className="font-medium text-gray-900">{value}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${value}%`, backgroundColor: fill }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
