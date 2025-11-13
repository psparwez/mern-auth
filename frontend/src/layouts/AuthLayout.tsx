import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-dvh relative z-10 flex justify-center items-center w-full ">
      <div className="flex flex-1 flex-col justify-center px-6 lg:px-8 py-8 bg-linear-to-b from-transparent to-zinc-900 max-w-md mx-auto shadow-2xl backdrop-blur-md relative border border-zinc-800 overflow-hidden  rounded-3xl">
        <Outlet />

        <div className="absolute size-24 rounded-full bg-primary blur-[100px] top-0"></div>
      </div>
    </div>
  );
};

export default AuthLayout;
