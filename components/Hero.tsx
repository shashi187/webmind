import { BsExclamation } from "react-icons/bs";

export const Hero = () => {
  return (
    <>
      <div className=" w-full h-full text-black">
        <div className="mx-10 -mt-10 overflow-hidden rounded-2xl bg-gray-50">
          <div className="flex justify-center flex-col items-center">
            <h2 className="flex z-1 items-center text-[0.75rem] text-gray-600 font-medium pt-50 justify-center gap-2">
              <div className="bg-red-500 h-2 w-2 "></div>
              Pause or cancel anytime
            </h2>
            <h1 className="text-7xl font-bold text-center leading-25 ">
              Custom & subscription <br /> Based Design Solutions
            </h1>
            <p className="max-w-2xl text-center pt-10">
              Get high-quality Website, Mobile App, and Dashboard UI/UX design
              without hiring, contracts, or delays.
            </p>
            <div className="flex justify-center pt-10 gap-3">
              <button className="flex items-center bg-black p-2 rounded-lg justify-center gap-2">
                <div className="bg-green-500 rounded-full h-2 w-2 text-"></div>
                <a href="#start" className="text-sm text-white">
                  Start Today
                </a>
              </button>
              <button className="flex items-center bg-linear-to-r from-blue-400 via-blue-500 to-blue-400 p-2 rounded-lg justify-center gap-2">
                <a href="#start" className="text-sm text-white">
                  See Pricing
                </a>
                <BsExclamation className="text-white italic text-xl" />
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute blur-3xl -top-146 w-full h-52 bg-linear-to-r from-purple-300 via-yellow-100 to-red-300">hii</div>
            <img src="svgs/Emoji/e1.svg" alt="emoji1" className="absolute -top-68 left-25" />
            <img src="svgs/Emoji/e4.svg" alt="emoji4" className="absolute right-28 -top-10 " />
            <img src="svgs/Emoji/e3.svg" alt="emoji3" className="absolute -left-5" />
            <img src="svgs/Emoji/e2.svg" alt="emoji2" className="absolute -top-130 right-0" />
          </div>
          {/* <div className="flex gap-1 p-1 rounded-xl w-6/10 bg-black h-120 my-22 mx-auto">
            <div className="bg-white h-full w-1/3 "></div>
            <div className="bg-white h-full w-1/3 "></div>
            <div className="bg-white h-full w-1/3 "></div>
          </div> */}
          <div>
            <img src="hero.png" alt="hero" className="w-6/10 mx-auto" />
          </div>
        </div>
      </div>
    </>
  );
};
