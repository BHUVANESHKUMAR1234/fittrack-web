import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { WORKOUT_TYPE_LABELS } from '@/utils/helpers';
import type { WorkoutSession, WorkoutSessionRequest } from '@/types';

const exerciseSchema = z.object({
  exerciseName: z.string().min(1, 'Exercise name is required'),
  sets: z.coerce.number().int().min(1).optional(),
  reps: z.coerce.number().int().min(1).optional(),
  weightKg: z.coerce.number().min(0).optional(),
  durationSeconds: z.coerce.number().int().min(0).optional(),
  distanceKm: z.coerce.number().min(0).optional(),
  orderIndex: z.number(),
});

const schema = z.object({
  name: z.string().min(1, 'Workout name is required').max(100),
  workoutType: z.enum(['STRENGTH','CARDIO','FLEXIBILITY','HIIT','YOGA','SPORTS','OTHER']),
  startedAt: z.string().min(1, 'Start time is required'),
  endedAt: z.string().optional(),
  durationMinutes: z.coerce.number().int().min(0).optional(),
  caloriesBurned: z.coerce.number().int().min(0).optional(),
  notes: z.string().max(500).optional(),
  exercises: z.array(exerciseSchema),
});

type FormValues = z.infer<typeof schema>;

interface WorkoutFormProps {
  defaultValues?: Partial<WorkoutSession>;
  onSubmit: (data: WorkoutSessionRequest) => void;
  isLoading?: boolean;
  onCancel?: () => void;
}

const workoutTypeOptions = Object.entries(WORKOUT_TYPE_LABELS).map(([value, label]) => ({
  value, label,
}));

export function WorkoutForm({ defaultValues, onSubmit, isLoading, onCancel }: WorkoutFormProps) {
  const {
    register, handleSubmit, control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultValues?.name ?? '',
      workoutType: defaultValues?.workoutType ?? 'STRENGTH',
      startedAt: defaultValues?.startedAt
        ? defaultValues.startedAt.slice(0, 16)
        : new Date().toISOString().slice(0, 16),
      durationMinutes: defaultValues?.durationMinutes,
      caloriesBurned: defaultValues?.caloriesBurned,
      notes: defaultValues?.notes ?? '',
      exercises: defaultValues?.exercises?.map((e, i) => ({ ...e, orderIndex: i })) ?? [],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'exercises' });

  const handleFormSubmit = (values: FormValues) => {
    onSubmit({
      ...values,
      exercises: values.exercises.map((ex, i) => ({ ...ex, orderIndex: i })),
    } as WorkoutSessionRequest);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5" noValidate>
      {/* Basic info */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Workout name" placeholder="Morning Strength" error={errors.name?.message} {...register('name')} />
        </div>
        <Select label="Type" options={workoutTypeOptions} error={errors.workoutType?.message} {...register('workoutType')} />
        <Input label="Started at" type="datetime-local" error={errors.startedAt?.message} {...register('startedAt')} />
        <Input label="Duration (minutes)" type="number" placeholder="60" {...register('durationMinutes')} />
        <Input label="Calories burned" type="number" placeholder="450" {...register('caloriesBurned')} />
      </div>
      <Input label="Notes (optional)" placeholder="How did it go?" {...register('notes')} />

      {/* Exercises */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-700">Exercises</h4>
          <Button
            type="button" variant="outline" size="sm"
            onClick={() => append({ exerciseName: '', orderIndex: fields.length })}
          >
            <Plus className="h-3.5 w-3.5" /> Add Exercise
          </Button>
        </div>
        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="rounded-xl border border-gray-200 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">Exercise {index + 1}</span>
                <button type="button" onClick={() => remove(index)} className="text-red-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <Input
                placeholder="Exercise name (e.g. Bench Press)"
                error={errors.exercises?.[index]?.exerciseName?.message}
                {...register(`exercises.${index}.exerciseName`)}
              />
              <div className="grid grid-cols-3 gap-3">
                <Input placeholder="Sets" type="number" {...register(`exercises.${index}.sets`)} />
                <Input placeholder="Reps" type="number" {...register(`exercises.${index}.reps`)} />
                <Input placeholder="Weight (kg)" type="number" step="0.5" {...register(`exercises.${index}.weightKg`)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        {onCancel && <Button type="button" variant="outline" onClick={onCancel} className="flex-1">Cancel</Button>}
        <Button type="submit" fullWidth={!onCancel} loading={isLoading}>
          {defaultValues?.id ? 'Update Workout' : 'Log Workout'}
        </Button>
      </div>
    </form>
  );
}
