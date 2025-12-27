export const About = () => {
  return (
    <>
      <div className="mt-20 text-black">
        <div className="flex gap-2 justify-center items-center">
          <div className="bg-green-500 h-2 w-2 text-"></div>
          <p className="text-[0.75rem] text-gray-600">About</p>
        </div>
        <div>
          <h1 className="text-5xl pt-5 font-bold text-center leading-16">
            A seamless design experience, <br /> anywhere you work
          </h1>
          <p className="text-center text-gray-600 pt-10">
            webmind.studio was created to solve a common problem: great design
            shouldn’t require long-term <br /> contracts or expensive in-house teams.
            We offer a flexible UI/UX subscription that lets you request designs <br />
            as needed — from landing pages to complex dashboards — all delivered
            with speed and clarity.
          </p>
        </div>
        <div className="w-[72%] mt-20 mx-auto border border-gray-300 rounded-2xl">
            <div className="p-2 rounded-2xl overflow-hidden">
                <img src="about.png" alt="aboutUs" className="rounded-2xl" />
            </div>
        </div>
      </div>
    </>
  );
};
