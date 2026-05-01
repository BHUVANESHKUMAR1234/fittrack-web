import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Dumbbell } from 'lucide-react';
import { useWorkouts, useCreateWorkout } from '@/hooks/useWorkouts';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/common/Modal';
import { PageLoader, EmptyState } from '@/components/common';
import { WorkoutCard } from '@/components/features/workout/WorkoutCard';
import { WorkoutForm } from '@/components/features/workout/WorkoutForm';
import type { WorkoutSessionRequest } from '@/types';

export default function WorkoutsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [modalOpen, setModalOpen] = useState(searchParams.get('new') === 'true');
  const [page, setPage] = useState(0);

  const { data, isLoading } = useWorkouts(page);
  const createWorkout = useCreateWorkout();

  useEffect(() => {
    if (searchParams.get('new') === 'true') setModalOpen(true);
  }, [searchParams]);

  const handleCreate = (values: WorkoutSessionRequest) => {
    createWorkout.mutate(values, {
      onSuccess: () => {
        setModalOpen(false);
        setSearchParams({});
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {data?.totalElements ?? 0} total workout{data?.totalElements !== 1 ? 's' : ''}
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" /> Log Workout
        </Button>
      </div>

      {/* List */}
      {isLoading ? (
        <PageLoader />
      ) : data?.content.length === 0 ? (
        <EmptyState
          icon={Dumbbell}
          title="No workouts yet"
          description="Start tracking your fitness journey by logging your first workout."
          action={
            <Button onClick={() => setModalOpen(true)}>
              <Plus className="h-4 w-4" /> Log your first workout
            </Button>
          }
        />
      ) : (
        <>
          <div className="space-y-3">
            {data?.content.map((w) => <WorkoutCard key={w.id} workout={w} />)}
          </div>

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <Button
                variant="outline" size="sm"
                disabled={data.first}
                onClick={() => setPage((p) => p - 1)}
              >Previous</Button>
              <span className="text-sm text-gray-500">
                Page {data.number + 1} of {data.totalPages}
              </span>
              <Button
                variant="outline" size="sm"
                disabled={data.last}
                onClick={() => setPage((p) => p + 1)}
              >Next</Button>
            </div>
          )}
        </>
      )}

      {/* Create modal */}
      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setSearchParams({}); }} title="Log Workout" size="xl">
        <WorkoutForm
          onSubmit={handleCreate}
          isLoading={createWorkout.isPending}
          onCancel={() => { setModalOpen(false); setSearchParams({}); }}
        />
      </Modal>
    </div>
  );
}
