import { useState } from 'react';
import { Plus, Salad, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { useDailyNutrition, useAddNutrition, useDeleteNutrition } from '@/hooks/useNutrition';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/common/Modal';
import { PageLoader, EmptyState } from '@/components/common';
import { Card, CardHeader, CardTitle } from '@/components/common/Card';
import { NutritionForm } from '@/components/features/nutrition/NutritionForm';
import { MEAL_TYPE_LABELS, todayISO } from '@/utils/helpers';
import type { NutritionLog, NutritionLogRequest } from '@/types';

export default function NutritionPage() {
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const [modalOpen, setModalOpen] = useState(false);

  const { data: logs, isLoading } = useDailyNutrition(selectedDate);
  const addEntry = useAddNutrition();
  const deleteEntry = useDeleteNutrition();

  const handleAdd = (values: NutritionLogRequest) => {
    addEntry.mutate(values, { onSuccess: () => setModalOpen(false) });
  };

  // Group by meal type
  const grouped = (logs ?? []).reduce<Record<string, NutritionLog[]>>((acc, log) => {
    if (!acc[log.mealType]) acc[log.mealType] = [];
    acc[log.mealType].push(log);
    return acc;
  }, {});

  // Daily totals
  const totals = (logs ?? []).reduce(
    (acc, l) => ({
      calories: acc.calories + l.calories,
      protein: acc.protein + (l.proteinG ?? 0),
      carbs: acc.carbs + (l.carbsG ?? 0),
      fat: acc.fat + (l.fatG ?? 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <div className="space-y-5">
      {/* Header + date picker */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="date"
          value={selectedDate}
          max={todayISO()}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" /> Add Entry
        </Button>
      </div>

      {/* Daily macro summary */}
      {logs && logs.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Calories', value: `${totals.calories} kcal`, color: 'bg-orange-50 text-orange-700' },
            { label: 'Protein', value: `${totals.protein.toFixed(1)}g`, color: 'bg-blue-50 text-blue-700' },
            { label: 'Carbs', value: `${totals.carbs.toFixed(1)}g`, color: 'bg-yellow-50 text-yellow-700' },
            { label: 'Fat', value: `${totals.fat.toFixed(1)}g`, color: 'bg-red-50 text-red-700' },
          ].map(({ label, value, color }) => (
            <div key={label} className={`rounded-xl p-4 ${color}`}>
              <p className="text-xs font-medium opacity-70">{label}</p>
              <p className="text-xl font-bold mt-1">{value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Logs by meal */}
      {isLoading ? (
        <PageLoader />
      ) : logs?.length === 0 ? (
        <EmptyState
          icon={Salad}
          title={`No entries for ${format(new Date(selectedDate + 'T00:00:00'), 'MMMM d, yyyy')}`}
          description="Track your meals and nutrition for the day."
          action={<Button onClick={() => setModalOpen(true)}><Plus className="h-4 w-4" />Add first entry</Button>}
        />
      ) : (
        <div className="space-y-4">
          {(['BREAKFAST', 'LUNCH', 'DINNER', 'SNACK'] as const).map((meal) => {
            const entries = grouped[meal];
            if (!entries?.length) return null;
            const mealCalories = entries.reduce((s, e) => s + e.calories, 0);
            return (
              <Card key={meal}>
                <CardHeader>
                  <CardTitle>{MEAL_TYPE_LABELS[meal]}</CardTitle>
                  <span className="text-sm font-medium text-gray-500">{mealCalories} kcal</span>
                </CardHeader>
                <div className="space-y-2">
                  {entries.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{entry.foodName}</p>
                        <p className="text-xs text-gray-500">
                          {entry.quantityGrams}g · {entry.calories} kcal
                          {entry.proteinG ? ` · ${entry.proteinG}g protein` : ''}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteEntry.mutate(entry.id)}
                        className="ml-2 p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                        aria-label="Delete entry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Nutrition Entry" size="lg">
        <NutritionForm
          defaultValues={{ logDate: selectedDate }}
          onSubmit={handleAdd}
          isLoading={addEntry.isPending}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
