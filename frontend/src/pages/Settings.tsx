import SessionCard from '@/components/SessionCard';
import useSessions from '../hooks/useSessions';
import LoadingScreen from '@/components/LoadingScreen';

const Settings = () => {
  const { sessions, isPending, isSuccess, isError } = useSessions();

  if (isPending) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex flex-1 flex-col justify-center px-6 lg:px-8 py-8 bg-linear-to-b from-transparent to-zinc-900 max-w-4xl mx-auto shadow-2xl backdrop-blur-md relative border border-zinc-800 overflow-hidden  rounded-3xl">
      <h2>My Sessions</h2>
      {isError && <p>Failed to get sessions.</p>}
      {isSuccess && (
        <div>
          {sessions?.map((session) => (
            <SessionCard key={session._id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
};
export default Settings;
