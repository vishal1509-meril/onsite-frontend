import Image from "next/image";
import React from "react";
import Icon1 from "@/app/svgs/icon1";
import Icon2 from "@/app/svgs/icon2";
import Icon3 from "@/app/svgs/icon3";

const Cards = () => {
  return (
    <div className="p-7 ">
      <h2 className="font-medium">Request Summary</h2>
      <div className="mt-4">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#FEE4CB] w-auto h-[160px] p-4 rounded-xl">
            <Icon1 />
            <div  className="pt-3.5">
              <span className="font-bold text-lg">1K</span>
            </div>
            <div className="pt-1">
              <span className="text-sm">Total Requests</span>
            </div>
          </div>
          <div className="bg-[#DBF6FD] w-auto h-[160px] p-4 rounded-xl">
            <Icon2 />
            <div  className="pt-3.5">
              <span className="font-bold text-lg">300</span>
            </div>
            <div className="pt-1">
              <span className="text-sm">Approved Requests</span>
            </div>
          </div>
          <div className="bg-[#CAFDE9] w-auto h-[160px] p-4 rounded-xl">
            <Icon3 />
            <div  className="pt-3.5">
              <span className="font-bold text-lg">300</span>
            </div>
            <div className="pt-1">
              <span className="text-sm">Pending Requests</span>
            </div>
          </div>
          <div className="bg-[#FFD3E2] w-auto h-[160px] p-4 rounded-xl">
            <Image
              src={"/Subtract.svg"}
              width={20}
              height={20}
              alt="subtract"
            ></Image>
            <div  className="pt-3.5">
              <span className="font-bold text-lg">15</span>
            </div>
            <div className="pt-1">
              <span className="text-sm">Rejected Requests</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
