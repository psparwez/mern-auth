import useDeleteSession from '../hooks/useDeleteSession';

const SessionCard = ({ session }) => {
  const { _id, createdAt, userAgent, isCurrent } = session;

  const { deleteSession, isPending } = useDeleteSession(_id);

  return (
    <div className="space-y-4 flex gap-4 items-start">
      <div className="flex flex-col ">
        <p>
          {new Date(createdAt).toLocaleString('en-US')}
          {isCurrent && ' (current session)'}
        </p>
        <p>{userAgent}</p>
      </div>
      {!isCurrent && (
        <button onClick={deleteSession} isLoading={isPending}>
          &times;
        </button>
      )}
    </div>
  );
};
export default SessionCard;
