'use client'
import Image from "next/image";
import React from "react";
import { useState } from "react";

const page = () => {

    const [hasInput, setHasInput] = useState(false);


  return (
    <div className="p-7">
      <div className="flex justify-between">
        <div className=" relative w-[35%] ">
          <input
            type="text"
            placeholder="Search"
            className="border-1 bg-[#ECF2FF] w-full py-2 rounded-md px-4 "
            onChange={(e) => setHasInput(e.target.value !== "")}
          ></input>
          {!hasInput && (
          <Image
            src={"/search.svg"}
            alt="searchlogo"
            width={20}
            height={20}
            className="opacity-50 absolute right-2 top-[25%]"
          />
        )}
        </div>
        
        <div className="flex w-[20%] gap-5">
          <div className="flex border-1 rounded-md bg-white w-full px-6 h-full justify-between">
            <select>
              <option value="123">Status</option>
              <option value="33">atul</option>
              <option value="12345">vish</option>
            </select>
          </div>
          <div className="flex border-1 rounded-md bg-amber-100 w-full px-6 h-full items-center gap-3">
            <span>Add</span>
            <Image src={"/add.svg"} alt="add" height={20} width={13} />
          </div>
        </div>
      </div>
      <div className="py-6">
        <table className="w-full h-full ">
          <thead className="w-full bg-[#ECF2FF] ">
            <tr className="">
              <th className="rounded-l-xl h-12 align-middle text-center">
                Sr No.
              </th>
              <th className="align-middle h-12 text-center">
                Event Calculator
              </th>
              <th className="align-middle h-12 text-center">Company Name</th>
              <th className="align-middle h-12 text-center">Region</th>
              <th className="align-middle h-12 text-center">Country</th>
              <th className="align-middle h-12 text-center">Status</th>
              <th className="align-middle h-12 text-center">From Date</th>
              <th className="align-middle h-12 text-center">To Date</th>
              <th className="rounded-r-xl align-middle h-12 text-center">
                View
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b text-center">
              <td className="p-4 align-middle items-center">1</td>
              <td className="p-4 align-middle items-center">
                Nikita Abhishek Abhishek
              </td>
              <td className="p-4 align-middle items-center">
                Meril Life Sciences India Private Limited
              </td>
              <td className="p-4 align-middle items-center">Gujarat</td>
              <td className="p-4 align-middle items-center">India</td>
              <td className="p-4 align-middle items-center">
                Approved By Rajendra Barad
              </td>
              <td className="p-4 align-middle items-center">11/11/23</td>
              <td className="p-4 align-middle items-center border-r">
                11/11/23
              </td>
              <td className="p-4 align-middle items-center flex h-full">
                <div className="flex justify-center gap-3.5 h-full">
                  <Image src={"/view.svg"} alt="view" height={20} width={20} />
                  <Image
                    src={"/download.svg"}
                    alt="download"
                    height={20}
                    width={20}
                  />
                </div>
              </td>
            </tr>
            <tr className="border-b text-center">
              <td className="p-4 align-middle items-center">1</td>
              <td className="p-4 align-middle items-center">
                Nikita Abhishek Abhishek
              </td>
              <td className="p-4 align-middle items-center">
                Meril Life Sciences India Private Limited
              </td>
              <td className="p-4 align-middle items-center">Gujarat</td>
              <td className="p-4 align-middle items-center">India</td>
              <td className="p-4 align-middle items-center">
                Approved By Rajendra Barad
              </td>
              <td className="p-4 align-middle items-center">11/11/23</td>
              <td className="p-4 align-middle items-center border-r">
                11/11/23
              </td>
              <td className="p-4 align-middle items-center flex h-full">
                <div className="flex justify-center gap-3.5 h-full">
                  <Image src={"/view.svg"} alt="view" height={20} width={20} />
                  <Image
                    src={"/download.svg"}
                    alt="download"
                    height={20}
                    width={20}
                  />
                </div>
              </td>
            </tr>
            <tr className="border-b text-center">
              <td className="p-4 align-middle items-center">1</td>
              <td className="p-4 align-middle items-center">
                Nikita Abhishek Abhishek
              </td>
              <td className="p-4 align-middle items-center">
                Meril Life Sciences India Private Limited
              </td>
              <td className="p-4 align-middle items-center">Gujarat</td>
              <td className="p-4 align-middle items-center">India</td>
              <td className="p-4 align-middle items-center">
                Approved By Rajendra Barad
              </td>
              <td className="p-4 align-middle items-center">11/11/23</td>
              <td className="p-4 align-middle items-center border-r">
                11/11/23
              </td>
              <td className="p-4 align-middle items-center flex h-full">
                <div className="flex justify-center gap-3.5 h-full">
                  <Image src={"/view.svg"} alt="view" height={20} width={20} />
                  <Image
                    src={"/download.svg"}
                    alt="download"
                    height={20}
                    width={20}
                  />
                </div>
              </td>
            </tr>
            <tr className="border-b text-center">
              <td className="p-4 align-middle items-center">1</td>
              <td className="p-4 align-middle items-center">
                Nikita Abhishek Abhishek
              </td>
              <td className="p-4 align-middle items-center">
                Meril Life Sciences India Private Limited
              </td>
              <td className="p-4 align-middle items-center">Gujarat</td>
              <td className="p-4 align-middle items-center">India</td>
              <td className="p-4 align-middle items-center">
                Approved By Rajendra Barad
              </td>
              <td className="p-4 align-middle items-center">11/11/23</td>
              <td className="p-4 align-middle items-center border-r">
                11/11/23
              </td>
              <td className="p-4 align-middle items-center flex h-full">
                <div className="flex justify-center gap-3.5 h-full">
                  <Image src={"/view.svg"} alt="view" height={20} width={20} />
                  <Image
                    src={"/download.svg"}
                    alt="download"
                    height={20}
                    width={20}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};


export default page;
