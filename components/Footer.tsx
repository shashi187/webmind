export const Footer = () => {
  return (
    <>
      <div className="max-w-6xl mx-auto">
        <div className="text-black flex border-t border-slate-400 justify-between items-start max-w-6xl mx-auto py-20 px-10">
          <div>
            <p className="text-4xl font-semibold">
              Subscription-based <br /> UI/UX design. Prefer to <br /> email?
            </p>
            <form action="">
              <input type="email" placeholder="Enter your email" className="py-2 px-4 border rounded-xl" />
            </form>
          </div>
          <div className="flex gap-12">
            <div className="flex flex-col gap-3">
              <li className="list-none">Links</li>
              <li className="list-none text-gray-500">
                <a href="">Services</a>
              </li>
              <li className="list-none text-gray-500">
                <a href="">How it Works</a>
              </li>
              <li className="list-none text-gray-500">
                <a href="">Pricings</a>
              </li>
              <li className="list-none text-gray-500">
                <a href="">F.A.Qs</a>
              </li>
            </div>
            <div className="flex flex-col gap-3">
              <li className="list-none">Contacts</li>
              <li className="list-none text-gray-500">Creative@webmind.studio</li>
              <li className="list-none text-gray-500">
                <a href="">Whatsapp</a>
              </li>
            </div>
          </div>
        </div>
        <div className="border-b border-slate-300 pb-10">
            <img src="svgs/Logo/logo.svg" alt="logo" className="h-40 w-full" />
        </div>
        <div className="flex justify-between items-center">
            <div className="text-black">
                © 2025 Webmind.studio | All rights reserved.
            </div>
            <div className="flex gap-4 py-10">
                <img src="svgs/Icons/x.svg" alt="x" />
                <img src="svgs/Icons/f.svg" alt="f" />
                <img src="svgs/Icons/in.svg" alt="in" />
            </div>
        </div>
      </div>
    </>
  );
};
