import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import LoadingScreen from './LoadingScreen';
import Home from '@/pages/Home';

const AppContainer = () => {
  const { user, isLoading, isError } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isError || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Home />;
};

export default AppContainer;
