import LoadingScreen from '@/components/LoadingScreen';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <LoadingScreen />;
  }

  const { email, verified, createdAt } = user;

  return (
    <div className=" flex flex-1 flex-col justify-center px-6 lg:px-8 py-8 bg-linear-to-b from-transparent to-zinc-900 max-w-md mx-auto shadow-2xl backdrop-blur-md relative border border-zinc-800 overflow-hidden  rounded-3xl">
      <h2 className="text-2xl font-semibold text-orange-100 mb-6 text-center">My Account</h2>

      {!verified && (
        <div className="mb-4 rounded-xl bg-orange-500/10 text-orange-300 p-4  font-medium flex gap-3 items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            className="fill-orange-200"
          >
            <path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
          </svg>
          Please verify your email
        </div>
      )}

      <div className="space-y-3">
        <p>
          <span className="font-semibold text-zinc-400">Email:</span> <span className="text-primary">{email}</span>
        </p>

        <p className="">
          <span className="font-semibold text-zinc-400">Created on:</span>{' '}
          <span className="text-zinc-400">
            {new Date(createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </p>
      </div>

      <div className="mt-6 text-center">
        <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow transition duration-200">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default Profile;
