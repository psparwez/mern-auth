import { Navigate, Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import useAuth from '@/hooks/useAuth';

const Home = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Navbar />
      <div className="min-h-dvh flex items-center justify-center w-full">
        <Outlet />
      </div>
    </>
  );
};

export default Home;
