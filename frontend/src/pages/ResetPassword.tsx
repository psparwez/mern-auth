import BackToLogin from '@/components/common/BackToLogin';
import ResetPasswordForm from '@/components/ResetPasswordForm';
import { Link, useSearchParams } from 'react-router-dom';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();

  const code = searchParams.get('code');
  const exp = Number(searchParams.get('exp'));
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const linkIsValid = code && exp && exp > now;

  return (
    <div className="text-center">
      {linkIsValid ? (
        <>
          <figure className="size-20 rounded-full bg-amber-500/5 flex items-center justify-center mx-auto border border-orange-500/10 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="40px"
              viewBox="0 -960 960 960"
              width="40px"
              className="fill-orange-200"
            >
              <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z" />
            </svg>
          </figure>
          <h1 className="text-2xl font-bold text-white mb-4">Reset Your Password</h1>
          <p className="text-zinc-300/80 text-balance mb-6">
            Enter a new password below to regain access to your account.
          </p>
          <ResetPasswordForm code={code!} />
        </>
      ) : (
        <>
          <figure className="size-20 rounded-full bg-amber-500/5 flex items-center justify-center mx-auto border border-orange-500/10 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="40px"
              viewBox="0 -960 960 960"
              width="40px"
              className="fill-orange-200"
            >
              <path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
            </svg>
          </figure>

          <h1 className="text-2xl font-semibold text-red-400 mb-4">Invalid or Expired Link</h1>
          <p className="text-zinc-300 mb-6 text-balance">The password reset link you used is invalid or has expired.</p>

          <Link
            to="/password/forgot"
            className="block mt-4 rounded-md bg-primary/70 px-4 py-2 font-medium text-orange-50 hover:bg-primary"
          >
            Request a New Reset Link
          </Link>
          <BackToLogin />
        </>
      )}
    </div>
  );
};

export default ResetPassword;
