export const Works = () => {
  return (
    <>
      <div className="flex flex-col mt-30 text-black justify-center items-center gap-5 ">
        <div className="flex gap-2 justify-center items-center">
          <div className="bg-green-500 h-2 w-2 text-"></div>
          <p className="text-[0.75rem] text-gray-600">How it Works</p>
        </div>
        <h1 className="text-5xl font-bold text-center">
          Design subscriptions <br /> made simple
        </h1>
        <h3 className="text-center pb-20 text-gray-400">
          Skip the hassle of freelancers and in-house hiring. With
          webmind.studio, you <br /> submit design requests, we deliver fast —
          you revise until satisfied.
        </h3>
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          <img
            src="works1.png"
            alt="works1"
            className="row-span-2 w-full h-172 rounded-3xl"
          />
          <img src="works2.png" alt="works2" className="w-full h-84 rounded-3xl" />
          <img src="works3.png" alt="works3" className="w-full h-84 rounded-3xl" />
        </div>
      </div>
    </>
  );
};
