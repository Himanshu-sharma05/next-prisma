"use client"
import { login } from "@/lib/auth"
import Image from "next/image"

const page = () => {
  return (
    <div className="w-screen h-screen flex justify-center bg-gray-50">
        <div className=" w-fit h-fit pt-10 pb-10 px-10 rounded-xl mt-30 bg-white text-center flex-col gap-3 shadow-lg backdrop-blur-lg">
            <div className="px-10">
            <div className="text-2xl font-Poppins font-bold text-[#121212]">Welcome to Job list</div>
            <div className=" font-Poppins text-gray-600">Signin to put jobs or apply for jobs</div>
            </div>
            <button onClick={login} className="mt-10 border-2 border-gray-500 p-2 rounded-lg w-full px-5 flex justify-center hover:cursor-pointer hover:bg-gray-50 hover:border-gray-50 transition-all duration-150 ease-in-out">
                <div className="flex gap-4 items-center ">
                    <Image src={'/github-mark.svg'} alt="github-logo" width={20} height={20} />
                    <div className="mt-0.5">Continue with github</div>
                </div>
                
            </button>
            <div className="mt-5 text-gray-600 mx-auto  text-sm">
                <div>By signin in you are agreeing to our <a href="" className="text-blue-500">Terms and Conditions</a></div>
                <div>And accepting our <a className="text-blue-500" href="">Privacy policy.</a></div>
            </div>
        </div>
    </div>
  )
}
export default page