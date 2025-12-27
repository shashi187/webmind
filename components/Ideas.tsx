import { FaGreaterThan } from "react-icons/fa";
export const Ideas = () => {
  return (
    <>
      <div className="mt-20 w-full bg-blue-50">
        <div className="flex flex-col gap-20 py-20">
          <div className="flex justify-center items-center gap-20">
            <div className="flex flex-col text-black gap-6">
              <div className="flex gap-2 justify-start items-center">
                <div className="bg-red-500 h-2 w-2 "></div>
                <p className="text-[0.75rem] text-gray-600">
                  Ideas into online
                </p>
              </div>
              <h1 className="text-5xl font-bold text-start">
                Save ideas as you <br /> search
              </h1>
              <h3 className="text-start text-gray-400">
                Share inspiration, references, and feedback directly with our
                team to <br /> speed up your design process.
              </h3>
              <div>
                <button className="flex flex-none justify-center items-center gap-2 px-2 py-2 bg-linear-to-br from-blue-400 via-blue-500 to-blue-400 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition">
                  <a href="">Explore How It Works </a> <FaGreaterThan />
                </button>
              </div>
            </div>
            <div>
              <img
                src="idea1.png"
                alt="idea1"
                className="h-120 w-lg rounded-2xl"
              />
            </div>
          </div>
          <div className="flex flex-row-reverse justify-center items-center gap-20">
            <div className="flex flex-col text-black gap-6">
              <div className="flex gap-2 justify-start items-center">
                <div className="bg-green-500 h-2 w-2 "></div>
                <p className="text-[0.75rem] text-gray-600">
                  Share Designs
                </p>
              </div>
              <h1 className="text-5xl font-bold text-start">
                Share Design with <br /> anyone
              </h1>
              <h3 className="text-start text-gray-400">
               Easily share designs with teammates, clients, or stakeholders — no extra <br /> tools required.
              </h3>
              <div>
                <button className="flex flex-none justify-center items-center gap-2 px-2 py-2 bg-linear-to-br from-blue-400 via-blue-500 to-blue-400 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition">
                  <a href="">Start Collaborating </a> <FaGreaterThan />
                </button>
              </div>
            </div>
            <div>
              <img
                src="idea2.png"
                alt="idea2"
                className="h-120 w-lg rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
