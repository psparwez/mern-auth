import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPassword } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import ErrorText from './common/ErrorText';
import BackToLogin from './common/BackToLogin';

interface ResetPasswordFormProps {
  code: string;
}

// Zod schema for password validation
const resetPasswordSchema = z.object({
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
});

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({ code }) => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const {
    mutate: resetUserPassword,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: resetPassword,
    onSuccess: () => {
      toast.success('Password updated successfully');
      navigate('/login', { replace: true });
    },
  });

  const onSubmit = (data: ResetPasswordFormData) => {
    resetUserPassword({ password: data.password, verificationCode: code });
  };

  return (
    <div className="text-center">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input
            id="password"
            type="password"
            placeholder="Enter new password"
            autoFocus
            className="input_box"
            {...register('password')}
          />
          {errors.password && <ErrorText message={errors.password.message} />}
        </div>

        {isError && <ErrorText message={error?.message || 'Something went wrong. Please try again.'} />}

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-md bg-primary/70 px-4 py-2 font-medium text-orange-100 hover:bg-primary disabled:opacity-50"
        >
          {isPending ? 'Updating...' : 'Reset Password'}
        </button>

        <BackToLogin />
      </form>
    </div>
  );
};

export default ResetPasswordForm;
