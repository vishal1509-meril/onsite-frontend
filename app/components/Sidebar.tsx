'use client'
import { ChartPie, ChartPieIcon, LogOut } from "lucide-react";
import Image from "next/image";
import { useRouter } from 'next/navigation';

import React from "react"

const Sidebar = () => {
    const navigate = useRouter();
  return (
    <div className="bg-indigo-50 sticky left-0 h-screen">
      <div className="w-full flex items-center justify-center p-3 cursor-pointer" onClick={() =>{ navigate.push('/Dashboard')}}>
        <Image src={"/logo.png"} width={120} height={87} alt="logo"></Image>
      </div>
      <div className="pr-5">
        
          <ul className="">
            <li className="mt-6 p-2 flex gap-2 hover:bg-indigo-200 rounded-r-lg ">
              <Image
                src={"/Graph 2.svg"}
                width={20}
                height={20}
                alt="pageelogo"
              ></Image>
              
              <button className="text-ml cursor-pointer" onClick={() =>{ navigate.push('/Onsite_Event_Monitoring_List')}}>Onsite Event Monitoring List</button>
            </li>
            <li className="p-2 mt-2 flex gap-2 hover:bg-indigo-200 rounded-r-lg">
              <Image
                src={"/file.svg"}
                width={20}
                height={20}
                alt="filelogo"
              ></Image>
              
              <span className="text-ml cursor-pointer" onClick={() =>{ navigate.push('/Distributor_Monitoring_List')}}>Distributor Monitoring List</span>
            </li>
          </ul>
        
        <div className="flex gap-2 absolute bottom-20 pl-3 ">
          {/* <Image
            src={"/SignOutIcon.svg"}
            width={20}
            height={20}
            alt="Singoutlogo"
          ></Image> */}
          <LogOut/>
          <span className="">Signout</span>
        </div>
      </div>
    </div>
  );
};


export default Sidebar;
