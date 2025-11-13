import { z } from 'zod';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';
import ErrorText from '@/components/common/ErrorText';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import BackToLogin from '@/components/common/BackToLogin';

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const {
    mutate: sendPasswordReset,
    isPending,
    isError,
    isSuccess,
    error,
  } = useMutation({
    mutationFn: sendPasswordResetEmail,
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    sendPasswordReset(data.email);
  };

  return (
    <div className="text-center">
      {isSuccess ? (
        <>
          <div className="w-full relative  rounded-4xl flex justify-center items-center p-4 gap-4 flex-col">
            <figure className="size-16 shrink-0 rounded-full bg-orange-500/10  flex items-center justify-center mb-4 mx-auto border border-orange-500/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="30px"
                viewBox="0 -960 960 960"
                width="30px"
                className="fill-orange-300"
              >
                <path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
              </svg>
            </figure>
            <p className="text-orange-100 text-base/7 text-balance mb-4 ">
              Email sent! Check your inbox for further instructions.
            </p>
          </div>
          <BackToLogin className="rounded-2xl!" />
        </>
      ) : (
        <>
          <figure className="size-20 rounded-full bg-amber-500/5 flex items-center justify-center mb-4 mx-auto border border-orange-500/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="36px"
              viewBox="0 -960 960 960"
              width="36px"
              className="fill-orange-200"
            >
              <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z" />
            </svg>
          </figure>
          <h2 className="text-[21px] font-semibold text-orange-50 mb-4">Forgot Password</h2>

          <p className="text-zinc-300/80 text-balance mb-6">
            Enter your email and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <input
                autoFocus
                type="email"
                placeholder="Your email"
                {...register('email')}
                className="input_box h-11!"
              />
              {errors.email && <ErrorText message={errors.email.message} />}
            </div>

            {isError && (
              <div className="flex gap-2 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  height="20px"
                  width="20px"
                  className="fill-red-400"
                >
                  <path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
                </svg>
                <p className="text-red-400 text-left">
                  {error ? error.message : 'Failed to send reset link. Try again.'}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-md bg-primary/70 px-4 py-2 font-medium text-orange-100 hover:bg-primary disabled:opacity-50"
            >
              {isPending ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>

          <p className="mt-6 text-zinc-400">
            Remember your password?{' '}
            <Link to="/login" className="text-primary/70 hover:text-primary font-semibold">
              Login
            </Link>
          </p>
        </>
      )}
    </div>
  );
};

export default ForgotPassword;
