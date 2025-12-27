export const Services = () => {
  return (
    <>
      <div className="pt-20 bg-red-50">
        <div className="flex flex-col gap-7">
          <div className="flex gap-2 justify-center items-center">
            <div className="bg-red-500 h-2 w-2 text-"></div>
            <p className="text-[0.75rem] text-gray-600">Services</p>
          </div>
          <h1 className="text-5xl text-black font-bold text-center">Our Services</h1>
          <h3 className="text-center pb-20 text-gray-400">
            We specialize in <span className="font-bold"> website, mobile app, and dashboard UI/UX <br /> design</span> ,
            delivered fast through a flexible subscription model.
          </h3>
        </div>
        <div className="flex justify-center items-center pb-30" >
            <img src="card1.png" alt="card1" className="h-100 w-80 rounded-3xl" />
            <img src="card2.png" alt="card2" className="rotate-4  h-100 w-80 rounded-3xl" />
            <img src="card3.png" alt="card3" className="-rotate-3 h-100 w-80 rounded-3xl" />
            <img src="card4.png" alt="card4" className="rotate-1 h-100 w-80 rounded-3xl" />
        </div>
      </div>
    </>
  );
};
