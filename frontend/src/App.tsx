import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AppContainer from './components/AppContainer';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import AuthLayout from './layouts/AuthLayout';
import { Toaster } from 'sonner';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <>
      <div className="min-h-screen w-full relative bg-black z-10">
        <Toaster richColors theme="dark" />
        <Routes>
          <Route path="/" element={<AppContainer />}>
            <Route index element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="email/verify/:code" element={<VerifyEmail />} />
            <Route path="password/forgot" element={<ForgotPassword />} />
            <Route path="password/reset" element={<ResetPassword />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
        {/* Golden Horizon Background with Top Glow */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(251, 191, 36, 0.25), transparent 70%), #000000',
          }}
        />

        {/* Your Content/Components */}
      </div>
    </>
  );
};

export default App;
