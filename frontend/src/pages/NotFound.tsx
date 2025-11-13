const NotFound = () => {
  return (
    <>
      <div className="min-h-dvh flex items-center justify-center w-full">
        <div className="flex flex-col flex-nowrap gap-12 max-w-[550px] w-full mx-auto  p-0 relative">
          <div className="flex items-center justify-center ">
            <p className="text-orange-100 text-lg relative">
              404, page not found.
              <span className="absolute -right-3 -bottom-2 -translate-y-1/2 blinking-cursor inline-block h-6 w-2.5 bg-[#a08b00e9]  animate-[blink_1s_step-start_infinite]"></span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
