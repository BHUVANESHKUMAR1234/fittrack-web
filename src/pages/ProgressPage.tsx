import { Dumbbell, Flame, Clock, TrendingUp, Trophy } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { PageLoader, StatCard } from '@/components/common';
import { Card, CardHeader, CardTitle } from '@/components/common/Card';
import { WeeklyChart, WorkoutTypeChart, MacroChart } from '@/components/features/progress/WeeklyChart';
import { formatCalories, formatDuration } from '@/utils/helpers';

export default function ProgressPage() {
  const { data: progress, isLoading } = useProgress();

  if (isLoading) return <PageLoader />;
  if (!progress) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats overview */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Workouts" value={progress.totalWorkouts} icon={Dumbbell} color="text-brand-600" />
        <StatCard label="Calories Burned" value={formatCalories(progress.totalCaloriesBurned)} icon={Flame} color="text-orange-500" />
        <StatCard label="Time Exercised" value={formatDuration(progress.totalMinutesExercised)} icon={Clock} color="text-blue-500" />
        <StatCard label="Avg / Week" value={`${progress.averageWorkoutsPerWeek}x`} icon={TrendingUp} color="text-purple-500" />
      </div>

      {/* Streak card */}
      <div className="rounded-2xl bg-gradient-to-r from-brand-600 to-green-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Current Streak</p>
            <p className="text-4xl font-bold mt-1">{progress.currentStreakDays} days</p>
            <p className="text-green-100 text-sm mt-1">
              Longest streak: {progress.longestStreakDays} days
            </p>
          </div>
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
            <Trophy className="h-8 w-8 text-white" />
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Workouts by Month</CardTitle>
          </CardHeader>
          <WeeklyChart data={progress.workoutsByMonth} />
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Workout Types</CardTitle>
          </CardHeader>
          {Object.keys(progress.workoutsByType).length > 0 ? (
            <WorkoutTypeChart data={progress.workoutsByType} />
          ) : (
            <p className="text-sm text-gray-400 text-center py-12">No workout data yet</p>
          )}
        </Card>
      </div>

      {/* Nutrition this week */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>This Week's Nutrition</CardTitle>
          </CardHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Total Calories', value: `${progress.nutritionThisWeek.totalCalories} kcal`, color: 'bg-orange-50 text-orange-700' },
                { label: 'Avg Daily', value: `${Math.round(progress.nutritionThisWeek.averageDailyCalories)} kcal`, color: 'bg-green-50 text-green-700' },
                { label: 'Protein', value: `${progress.nutritionThisWeek.totalProteinG.toFixed(1)}g`, color: 'bg-blue-50 text-blue-700' },
                { label: 'Carbs', value: `${progress.nutritionThisWeek.totalCarbsG.toFixed(1)}g`, color: 'bg-yellow-50 text-yellow-700' },
              ].map(({ label, value, color }) => (
                <div key={label} className={`rounded-xl p-3 ${color}`}>
                  <p className="text-xs font-medium opacity-70">{label}</p>
                  <p className="text-lg font-bold mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Macro Split (this week)</CardTitle>
          </CardHeader>
          <div className="py-2">
            <MacroChart
              protein={progress.nutritionThisWeek.totalProteinG}
              carbs={progress.nutritionThisWeek.totalCarbsG}
              fat={progress.nutritionThisWeek.totalFatG}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
