"use client"
import React from "react";
import Image from "next/image";
import GoogleFonts from "react-google-fonts";
import  {usePathname}  from "next/navigation"; 
const Navbar = () => {
  const path = usePathname()
  console.log(path.substring(1),'pathname')
  return (
    <nav className=" rounded-tl-4xl bg-amber-50  sticky top-0 ">
      <div className=" bg-indigo-50  border-[#BEBDC5CC] ">
        <div className="flex justify-between rounded-tl-4xl bg-white w-full h-full items-center p-[14px] shadow-lg">
          <h1 className="text-[32px]">{path.substring(1).replaceAll("_"," ")}</h1>
          <div className="flex gap-4">
            <div>
              <div className="text-[#252424] text-[19px] ">Login Profile</div>
              <div className="text-[15px] text-[#606060] flex justify-end">Submitter</div>
            </div>
            <div className="">
              <Image src={"/profile.jpg"} width={38} height={49} alt="pic" className="rounded-full w-[50px] h-[50px]" />
            </div>
          </div>
        </div>
        {/* <ul className="flex items-center space-x-6">
          <li>
            <span className="">
              Dashboard
            </span>
          </li>
        <li>
            <span className=''>
                Register
            </span>
        </li>
        </ul> */}
      </div>
    </nav>
  );
};

export default Navbar;
