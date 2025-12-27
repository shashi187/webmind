import { BsExclamation } from "react-icons/bs";
export const CTA = () => {
  return (
    <>
      <div className="text-black mb-20 border-b border-slate-300 flex overflow-hidden flex-col gap-6 relative pt-18 bg-linear-to-b from-blue-50 via-blue-100 to-blue-50 max-w-[75%] mx-auto text-center">
        <h1 className="text-7xl font-bold">
          Let's make <br /> your product <br /> stand out
        </h1>
        <h3 className="text-gray-500">
          Join founders and teams using webmind.studio to scale their design
          without the <br /> overhead.
        </h3>
        <div className="mx-auto pb-28">
          <button className="flex items-center justify-center self-center px-2 py-2 bg-linear-to-l from-blue-400 via-blue-500 to-blue-400 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition">
            <a href="">Start Subscription</a>
            <BsExclamation className="text-lg rotate-30" />
          </button>
        </div>
        <img
          src="svgs/Emoji/e1.svg"
          alt="emoji1"
          className="absolute top-48 left-25"
        />
        <img
          src="svgs/Emoji/e4.svg"
          alt="emoji4"
          className="absolute right-28 top-50 "
        />
        <img
          src="svgs/Emoji/e3.svg"
          alt="emoji3"
          className="absolute -left-5 top-85"
        />
        <img
          src="svgs/Emoji/e2.svg"
          alt="emoji2"
          className="absolute top-50 -right-8"
        />
      </div>
    </>
  );
};
