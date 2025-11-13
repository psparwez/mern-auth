import RippleLoader from './common/RippleLoader';

const LoadingScreen = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-black z-50 fixed inset-0">
      <RippleLoader color="#fbbf24" size={100} />
    </div>
  );
};

export default LoadingScreen;
