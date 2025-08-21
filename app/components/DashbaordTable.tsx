import React from "react";

const DashbaordTable = () => {
  return (
    <div className="p-7 w-full h-full">
      <div className="p-4 rounded-xl border-1 border-[#848484]/50">
        <h1 className="font-medium">All Requests</h1>
        <div className="mt-5">
          <table className="w-full h-full ">
            <thead className="w-full bg-[#ECF2FF] ">
              <tr className="">
                <th className="rounded-l-xl h-12 align-middle text-center">
                  Sr No.
                </th>
                <th className="align-middle h-12 text-center">
                  Event Calculator
                </th>
                <th className="align-middle h-12 text-center">MATS Number</th>
                <th className="align-middle h-12 text-center">Event Evaluator</th>
                <th className="align-middle h-12 text-center">Event Type</th>
                <th className="align-middle h-12 text-center">From Date</th>
                <th className="align-middle h-12 text-center">To Date</th>
                <th className="align-middle h-12 text-center rounded-r-xl">Status</th>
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
                <td className="p-4 align-middle items-center">
                  11/11/23
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashbaordTable;
