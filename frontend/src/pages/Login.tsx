import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import AuthHeader from '@/components/common/AuthHeader';
import { login } from '@/lib/api';
import { toast } from 'sonner';
import ErrorText from '@/components/common/ErrorText';
import { loginSchema, type LoginFormData } from '@/schemas/auth.schema';

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const redirectUrl = location.state?.redirectUrl || '/';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate: signIn, isPending } = useMutation({
    mutationFn: login,
    onSuccess: () => {
      navigate(redirectUrl, { replace: true });
      toast.success('Logged in successfully');
    },
    onError: (error) => {
      const message = error?.message || 'Invalid credentials';
      toast.error(message);
    },
  });

  const onSubmit = (data: LoginFormData) => {
    signIn(data);
  };

  return (
    <>
      <AuthHeader title="Hey, Welcome back!" />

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
                autoComplete="email"
                className="input_box"
                autoFocus
              />
              {errors.email && <ErrorText message={errors.email.message} />}
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="input_label">
                Password
              </label>
              <Link to="/password/forgot" className="font-semibold text-primary/70 hover:text-primary text-[13px]">
                Forgot password?
              </Link>
            </div>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                {...register('password')}
                autoComplete="current-password"
                className="input_box"
              />
              {errors.password && <ErrorText message={errors.password.message} />}
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full justify-center rounded-md bg-primary/70 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
            >
              {isPending ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-400">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-primary/80 hover:text-primary">
            Create account
          </Link>
        </p>
      </div>
    </>
  );
}
