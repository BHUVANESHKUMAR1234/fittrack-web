import { Link } from 'react-router-dom';
import { Dumbbell, Flame, Clock, TrendingUp, Plus, Salad } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useProgress } from '@/hooks/useProgress';
import { useWorkouts } from '@/hooks/useWorkouts';
import { StatCard, PageLoader, EmptyState } from '@/components/common';
import { Card, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { WorkoutCard } from '@/components/features/workout/WorkoutCard';
import { WeeklyChart } from '@/components/features/progress/WeeklyChart';
import { formatCalories, formatDuration } from '@/utils/helpers';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: progress, isLoading: progressLoading } = useProgress();
  const { data: workoutsPage, isLoading: workoutsLoading } = useWorkouts(0);

  if (progressLoading) return <PageLoader />;

  const recentWorkouts = workoutsPage?.content.slice(0, 3) ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Good {getGreeting()}, {user?.firstName}! 👋
        </h2>
        <p className="text-gray-500 mt-1">Here's your fitness overview.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Workouts"
          value={progress?.totalWorkouts ?? 0}
          icon={Dumbbell}
          trend="All time"
          color="text-brand-600"
        />
        <StatCard
          label="Current Streak"
          value={`${progress?.currentStreakDays ?? 0} days`}
          icon={Flame}
          trend="Keep it up!"
          color="text-orange-500"
        />
        <StatCard
          label="Minutes Exercised"
          value={formatDuration(progress?.totalMinutesExercised ?? 0)}
          icon={Clock}
          trend="Total"
          color="text-blue-500"
        />
        <StatCard
          label="Calories Burned"
          value={formatCalories(progress?.totalCaloriesBurned ?? 0)}
          icon={TrendingUp}
          trend="Total"
          color="text-purple-500"
        />
      </div>

      {/* Chart + Recent workouts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Weekly activity chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Activity</CardTitle>
            </CardHeader>
            {progress?.workoutsByMonth && (
              <WeeklyChart data={progress.workoutsByMonth} />
            )}
          </Card>
        </div>

        {/* Nutrition summary */}
        <Card>
          <CardHeader>
            <CardTitle>This Week's Nutrition</CardTitle>
            <Link to="/nutrition">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          {progress?.nutritionThisWeek ? (
            <div className="space-y-3">
              {[
                { label: 'Calories', value: `${progress.nutritionThisWeek.totalCalories} kcal`, color: 'bg-orange-100 text-orange-700' },
                { label: 'Protein', value: `${progress.nutritionThisWeek.totalProteinG.toFixed(1)}g`, color: 'bg-blue-100 text-blue-700' },
                { label: 'Carbs', value: `${progress.nutritionThisWeek.totalCarbsG.toFixed(1)}g`, color: 'bg-yellow-100 text-yellow-700' },
                { label: 'Fat', value: `${progress.nutritionThisWeek.totalFatG.toFixed(1)}g`, color: 'bg-red-100 text-red-700' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{label}</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${color}`}>{value}</span>
                </div>
              ))}
              <p className="text-xs text-gray-400 pt-2">
                Avg {Math.round(progress.nutritionThisWeek.averageDailyCalories)} kcal/day
              </p>
            </div>
          ) : (
            <EmptyState icon={Salad} title="No nutrition data" description="Start logging your meals" />
          )}
        </Card>
      </div>

      {/* Recent Workouts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Workouts</CardTitle>
          <div className="flex gap-2">
            <Link to="/workouts">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
            <Link to="/workouts?new=true">
              <Button size="sm">
                <Plus className="h-4 w-4" /> Log Workout
              </Button>
            </Link>
          </div>
        </CardHeader>
        {workoutsLoading ? (
          <PageLoader />
        ) : recentWorkouts.length > 0 ? (
          <div className="space-y-3">
            {recentWorkouts.map((w) => (
              <WorkoutCard key={w.id} workout={w} compact />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Dumbbell}
            title="No workouts yet"
            description="Log your first workout to get started"
            action={
              <Link to="/workouts?new=true">
                <Button size="sm"><Plus className="h-4 w-4" />Log Workout</Button>
              </Link>
            }
          />
        )}
      </Card>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
