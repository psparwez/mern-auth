import { verifyEmail } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';

const VerifyEmail = () => {
  const { code } = useParams();

  const { isPending, isSuccess, isError } = useQuery({
    queryKey: ['emailVerification', code],
    queryFn: () => verifyEmail(code),
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-6">
      <div className="w-full max-w-md rounded-lg bg-gray-800 p-8 shadow-lg text-center">
        {isPending ? (
          <p className="text-white text-lg">Verifying your email...</p>
        ) : (
          <>
            {isSuccess && (
              <>
                <h1 className="text-2xl font-bold text-green-400 mb-4">Email Verified!</h1>
                <p className="text-gray-300 mb-6">Your email has been successfully verified.</p>
                <Link
                  to="/login"
                  className="inline-block rounded-md bg-indigo-500 px-6 py-2 font-semibold text-white hover:bg-indigo-400"
                >
                  Go to Login
                </Link>
              </>
            )}

            {isError && (
              <>
                <h1 className="text-2xl font-bold text-red-400 mb-4">Verification Failed</h1>
                <p className="text-gray-300 mb-6">The link is either invalid or expired.</p>
                <div className="flex flex-col gap-4">
                  <Link
                    to="/password/forgot"
                    className="inline-block rounded-md bg-indigo-500 px-6 py-2 font-semibold text-white hover:bg-indigo-400"
                  >
                    Get a New Link
                  </Link>
                  <Link
                    to="/"
                    className="inline-block rounded-md border border-gray-600 px-6 py-2 font-semibold text-gray-200 hover:bg-gray-700"
                  >
                    Back to Home
                  </Link>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
