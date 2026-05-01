import { Dumbbell, Clock, Flame, ChevronRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn, formatDateTime, formatDuration, WORKOUT_TYPE_LABELS, WORKOUT_TYPE_COLORS } from '@/utils/helpers';
import { Button } from '@/components/common/Button';
import { useDeleteWorkout } from '@/hooks/useWorkouts';
import type { WorkoutSession } from '@/types';

interface WorkoutCardProps {
  workout: WorkoutSession;
  compact?: boolean;
}

export function WorkoutCard({ workout, compact = false }: WorkoutCardProps) {
  const deleteWorkout = useDeleteWorkout();
  const typeColor = WORKOUT_TYPE_COLORS[workout.workoutType] ?? '#6b7280';
  const typeLabel = WORKOUT_TYPE_LABELS[workout.workoutType] ?? workout.workoutType;

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.confirm('Delete this workout?')) {
      deleteWorkout.mutate(workout.id);
    }
  };

  return (
    <Link
      to={`/workouts/${workout.id}`}
      className={cn(
        'group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4',
        'hover:border-brand-300 hover:shadow-sm transition-all',
        compact && 'p-3'
      )}
    >
      {/* Type icon */}
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${typeColor}15` }}
      >
        <Dumbbell className="h-5 w-5" style={{ color: typeColor }} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-medium text-gray-900 truncate">{workout.name}</p>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: `${typeColor}15`, color: typeColor }}
          >
            {typeLabel}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-3 text-xs text-gray-500">
          <span>{formatDateTime(workout.startedAt)}</span>
          {workout.durationMinutes && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDuration(workout.durationMinutes)}
            </span>
          )}
          {workout.caloriesBurned && (
            <span className="flex items-center gap-1">
              <Flame className="h-3 w-3 text-orange-400" />
              {workout.caloriesBurned} kcal
            </span>
          )}
        </div>
        {!compact && workout.exercises.length > 0 && (
          <p className="mt-1 text-xs text-gray-400">
            {workout.exercises.length} exercise{workout.exercises.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          loading={deleteWorkout.isPending}
          className="text-red-400 hover:text-red-600 hover:bg-red-50"
          aria-label="Delete workout"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        <ChevronRight className="h-4 w-4 text-gray-400" />
      </div>
    </Link>
  );
}
