import { IoLogoFreebsdDevil } from "react-icons/io";
import { IoLogoModelS } from "react-icons/io";
import { IoLogoAlipay } from "react-icons/io5";
import { IoLogoIonitron } from "react-icons/io";
export const Brands = () => {
  return (
    <>
        <div className="flex flex-col justify-center items-center mt-20 pb-10 text-black">
            <p className="text-4xl font-bold mt-10 text-black text-center ">Brands we worked with</p>
            <div className="flex gap-3 py-5">
                <IoLogoAlipay className="w-25 h-25 border rounded-xl border-gray-200" />
                <IoLogoFreebsdDevil className="w-25 h-25 border rounded-xl border-gray-200" />
                <IoLogoIonitron className="w-25 h-25 border rounded-xl border-gray-200" />
                <IoLogoModelS className="w-25 h-25 border rounded-xl border-gray-200" />
            </div>
        </div>
    </>
    )
}