import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { userApi } from '@/api/user';
import { useAuthStore } from '@/store/authStore';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { Card, CardHeader, CardTitle } from '@/components/common/Card';
import { formatDate } from '@/utils/helpers';
import type { UpdateProfileRequest } from '@/types';

const schema = z.object({
  firstName: z.string().min(1, 'Required').max(50),
  lastName: z.string().min(1, 'Required').max(50),
  dateOfBirth: z.string().optional(),
  heightCm: z.coerce.number().min(50).max(300).optional().or(z.literal('')),
  weightKg: z.coerce.number().min(1).max(700).optional().or(z.literal('')),
});
type FormValues = z.infer<typeof schema>;

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      dateOfBirth: user?.dateOfBirth ?? '',
      heightCm: user?.heightCm ?? '',
      weightKg: user?.weightKg ?? '',
    },
  });

  const updateProfile = useMutation({
    mutationFn: (data: UpdateProfileRequest) => userApi.updateProfile(data),
    onSuccess: (updated) => {
      setUser(updated);
      toast.success('Profile updated!');
    },
    onError: () => toast.error('Failed to update profile.'),
  });

  const onSubmit = (values: FormValues) => {
    const payload: UpdateProfileRequest = {
      firstName: values.firstName,
      lastName: values.lastName,
      dateOfBirth: values.dateOfBirth || undefined,
      heightCm: values.heightCm ? Number(values.heightCm) : undefined,
      weightKg: values.weightKg ? Number(values.weightKg) : undefined,
    };
    updateProfile.mutate(payload);
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      {/* Avatar + name */}
      <Card>
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-2xl font-bold">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <p className="mt-1 text-xs text-gray-400">
              Member since {user?.createdAt ? formatDate(user.createdAt) : '—'}
            </p>
          </div>
        </div>
      </Card>

      {/* Edit form */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid grid-cols-2 gap-4">
            <Input label="First name" error={errors.firstName?.message} {...register('firstName')} />
            <Input label="Last name" error={errors.lastName?.message} {...register('lastName')} />
          </div>
          <Input label="Date of birth" type="date" {...register('dateOfBirth')} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Height (cm)" type="number" step="0.1" placeholder="175" error={errors.heightCm?.message as string} {...register('heightCm')} />
            <Input label="Weight (kg)" type="number" step="0.1" placeholder="75" error={errors.weightKg?.message as string} {...register('weightKg')} />
          </div>
          <div className="pt-2">
            <Button type="submit" loading={updateProfile.isPending} disabled={!isDirty}>
              Save Changes
            </Button>
          </div>
        </form>
      </Card>

      {/* Stats */}
      <Card>
        <CardHeader><CardTitle>Account Stats</CardTitle></CardHeader>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[
            { label: 'Current Streak', value: `${user?.streakDays ?? 0} days` },
            { label: 'Role', value: user?.role ?? '—' },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">{label}</p>
              <p className="mt-1 text-lg font-semibold text-gray-900">{value}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
