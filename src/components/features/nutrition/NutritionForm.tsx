import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { MEAL_TYPE_LABELS, todayISO } from '@/utils/helpers';
import type { NutritionLog, NutritionLogRequest } from '@/types';

const schema = z.object({
  logDate: z.string().min(1, 'Date is required'),
  mealType: z.enum(['BREAKFAST', 'LUNCH', 'DINNER', 'SNACK']),
  foodName: z.string().min(1, 'Food name is required').max(150),
  quantityGrams: z.coerce.number().min(0.1, 'Quantity must be > 0'),
  calories: z.coerce.number().int().min(0, 'Calories must be >= 0'),
  proteinG: z.coerce.number().min(0).optional(),
  carbsG: z.coerce.number().min(0).optional(),
  fatG: z.coerce.number().min(0).optional(),
});

type FormValues = z.infer<typeof schema>;

interface NutritionFormProps {
  defaultValues?: Partial<NutritionLog>;
  onSubmit: (data: NutritionLogRequest) => void;
  isLoading?: boolean;
  onCancel?: () => void;
}

const mealTypeOptions = Object.entries(MEAL_TYPE_LABELS).map(([value, label]) => ({ value, label }));

export function NutritionForm({ defaultValues, onSubmit, isLoading, onCancel }: NutritionFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      logDate: defaultValues?.logDate ?? todayISO(),
      mealType: defaultValues?.mealType ?? 'BREAKFAST',
      foodName: defaultValues?.foodName ?? '',
      quantityGrams: defaultValues?.quantityGrams,
      calories: defaultValues?.calories,
      proteinG: defaultValues?.proteinG,
      carbsG: defaultValues?.carbsG,
      fatG: defaultValues?.fatG,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid grid-cols-2 gap-4">
        <Input label="Date" type="date" error={errors.logDate?.message} {...register('logDate')} />
        <Select label="Meal type" options={mealTypeOptions} error={errors.mealType?.message} {...register('mealType')} />
      </div>
      <Input label="Food name" placeholder="Grilled Chicken Breast" error={errors.foodName?.message} {...register('foodName')} />
      <div className="grid grid-cols-2 gap-4">
        <Input label="Quantity (grams)" type="number" step="0.1" placeholder="150" error={errors.quantityGrams?.message} {...register('quantityGrams')} />
        <Input label="Calories (kcal)" type="number" placeholder="250" error={errors.calories?.message} {...register('calories')} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Input label="Protein (g)" type="number" step="0.1" placeholder="30" {...register('proteinG')} />
        <Input label="Carbs (g)" type="number" step="0.1" placeholder="0" {...register('carbsG')} />
        <Input label="Fat (g)" type="number" step="0.1" placeholder="5" {...register('fatG')} />
      </div>
      <div className="flex gap-3 pt-2">
        {onCancel && <Button type="button" variant="outline" onClick={onCancel} className="flex-1">Cancel</Button>}
        <Button type="submit" fullWidth={!onCancel} loading={isLoading}>
          {defaultValues?.id ? 'Update Entry' : 'Add Entry'}
        </Button>
      </div>
    </form>
  );
}
