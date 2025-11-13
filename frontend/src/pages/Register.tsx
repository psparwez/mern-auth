import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { register as registerUser } from '@/lib/api';
import AuthHeader from '@/components/common/AuthHeader';
import { registerSchema, type RegisterFormData } from '@/schemas/auth.schema';
import ErrorText from '@/components/common/ErrorText';

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate: signUp, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      toast.success('Registered successfully');
      navigate('/login', { replace: true });
    },
    onError: (error) => {
      const message = error?.message || 'Registration failed';
      toast.error(message);
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    signUp(data);
  };

  return (
    <>
      <AuthHeader title="Create your account" />

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="input_label">
              Email address
            </label>
            <div className="mt-2">
              <input
                id="email"
                type="email"
                {...register('email')}
                className="input_box"
                autoComplete="email"
                autoFocus
              />
              {errors.email && <ErrorText message={errors.email.message} />}
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="input_label">
              Password
            </label>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                {...register('password')}
                className="input_box"
                autoComplete="new-password"
              />
              {errors.password && <ErrorText message={errors.password.message} />}
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="input_label">
              Confirm Password
            </label>
            <div className="mt-2">
              <input
                id="confirmPassword"
                type="password"
                {...register('confirmPassword')}
                className="input_box"
                autoComplete="new-password"
              />
              {errors.confirmPassword && <ErrorText message={errors.confirmPassword.message} />}
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full justify-center rounded-md bg-primary/70 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
            >
              {isPending ? 'Creating account...' : 'Sign up'}
            </button>
          </div>
        </form>

        <p className="mt-7 text-center text-sm/6 text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary/80 hover:text-primary">
            Login
          </Link>
        </p>
      </div>
    </>
  );
}
