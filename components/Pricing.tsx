import { FaCheckCircle } from "react-icons/fa";
import { FaGreaterThan } from "react-icons/fa";
import { BsExclamation } from "react-icons/bs";
export const Pricing = () => {
  const pricingPlans = [
    {
      name: "Basic",
      subtitle: "Perfect for website Design",
      price: 999,
      features: [
        "1 dedicated Expert UI/UX designer",
        "Website or Landing Page UI/UX",
        "Wireframes (low-fidelity)",
        "High-fidelity UI design",
        "Basic clickable prototype",
        "Unlimited revisions",
      ],
    },
    {
      name: "Standard",
      subtitle: "Perfect for all UI UX Design",
      price: 2999,
      popular: true,
      features: [
        "1 dedicated Expert UI/UX designer",
        "Website, Mobile App & Dashboard UI/UX",
        "User flows & wireframes",
        "High-fidelity UI design",
        "Interactive prototype",
        "Design system, Variables & components",
        "Unlimited revisions",
      ],
    },
    {
      name: "Premium",
      subtitle: "Perfect for all UI UX Design",
      price: 7499,
      features: [
        "2 Senior UI/UX designer assigned",
        "Website, Mobile App & Dashboard UI/UX",
        "UX research & user journey",
        "Wireframes (low + high fidelity)",
        "Fully interactive prototype",
        "Design system, Variables & components",
        "Unlimited revisions",
      ],
    },
  ];
  return (
    <>
      <div className="pt-20">
        <div className="flex flex-col gap-7">
          <div className="flex gap-2 justify-center items-center">
            <div className="bg-green-500 h-2 w-2 text-"></div>
            <p className="text-[0.75rem] text-gray-600">Pricing</p>
          </div>
          <h1 className="text-5xl text-black font-bold text-center">
            Find the right plan for your <br /> gifting style
          </h1>
          <h3 className="text-center pb-10 text-gray-400">
            Pick a plan, submit requests, and get expert UI/UX design — fast,
            flexible, and reliable.
          </h3>
          <div className="w-8/10 flex gap-3 mx-auto pb-8">
            <div className="bg-gray-50 w-1/3 flex flex-col  border border-gray-200 rounded-3xl mx-auto p-3 gap-6">
              <div className="flex bg-white p-2 border border-gray-200 rounded-xl flex-col justify-evenly gap-4 text-black">
                <h1 className="text-2xl pt-4">Basic</h1>
                <h2 className="text-gray-500">Perfect for Website Design</h2>
                <h3 className="text-3xl font-bold">
                  $999.0{" "}
                  <span className="text-lg font-normal text-gray-500">
                    /Monthly access
                  </span>
                </h3>
                <button className="flex p-1 mb-2 rounded-lg bg-black text-white justify-center items-center gap-2">
                  <a href="" className="text-xl">
                    Get Started
                  </a>
                  <FaGreaterThan className="font-light" />
                </button>
              </div>
              <div>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    1 dedicated Expert UI/UX designer
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Website or Landing Page UI/UX
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Wireframes (low-fidelity)
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    High-fidelity UI design
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Basic clickable prototype
                  </p>
                </li>
                <li className="flex gap-2 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">Unlimited revisions</p>
                </li>
              </div>
            </div>
            <div className="bg-gray-50 w-1/3 flex flex-col  border border-gray-200 rounded-3xl mx-auto p-3 gap-6">
              <div className="flex bg-white p-2 border border-gray-200 rounded-xl flex-col justify-evenly gap-4 text-black">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl pt-4">Basic</h1>
                  <h1 className="text-white py-1 px-2 rounded-lg  border border-slate-200 bg-linear-to-b from-blue-300 via-blue-400 to-blue-300">
                    Popular
                  </h1>
                </div>
                <h2 className="text-gray-500">Perfect for Website Design</h2>
                <h3 className="text-3xl font-bold">
                  $2999.0{" "}
                  <span className="text-lg font-normal text-gray-500">
                    /Monthly access
                  </span>
                </h3>
                <button className="flex p-1 mb-2 rounded-lg bg-linear-to-b from-blue-400 via-blue-500 to-blue-400 text-white justify-center items-center gap-2">
                  <a href="" className="text-xl">
                    Get Started
                  </a>
                  <FaGreaterThan className="font-light" />
                </button>
              </div>
              <div>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    1 dedicated Expert UI/UX designer
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Website, Mobile App & Dashboard UI/UX
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    User flows & wireframes
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    High-fidelity UI design
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Interactive prototype
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Design system, Variables & components
                  </p>
                </li>
                <li className="flex gap-2 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">Unlimited revisions</p>
                </li>
              </div>
            </div>
            <div className="bg-gray-50 w-1/3 flex flex-col  border border-gray-200 rounded-3xl mx-auto p-3 gap-6">
              <div className="flex bg-white p-2 border border-gray-200 rounded-xl flex-col justify-evenly gap-4 text-black">
                <h1 className="text-2xl pt-4">Basic</h1>
                <h2 className="text-gray-500">Perfect for Website Design</h2>
                <h3 className="text-3xl font-bold">
                  $7499.0{" "}
                  <span className="text-lg font-normal text-gray-500">
                    /Monthly access
                  </span>
                </h3>
                <button className="flex p-1 mb-2 rounded-lg bg-black text-white justify-center items-center gap-2">
                  <a href="" className="text-xl">
                    Get Started
                  </a>
                  <FaGreaterThan className="font-light" />
                </button>
              </div>
              <div>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    2 Senior UI/UX designer assigned
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Website, Mobile App & Dashboard UI/UX
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    UX research & user journey
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Wireframes (low + high fidelity)
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Fully Interactive prototype
                  </p>
                </li>
                <li className="flex gap-2 border-b border-slate-200 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">
                    Design system, Variables & components
                  </p>
                </li>
                <li className="flex gap-2 items-center">
                  <FaCheckCircle className="text-green-400 bg-white" />
                  <p className="text-black text-lg py-3">Unlimited revisions</p>
                </li>
              </div>
            </div>
          </div>
          <div className="mx-auto pb-20">
            <button className="flex items-center px-2 py-2 bg-linear-to-l from-blue-400 via-blue-500 to-blue-400 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition">
              <a href="">Try Custom Project Basis</a>
              <BsExclamation className="text-lg rotate-30"/>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
