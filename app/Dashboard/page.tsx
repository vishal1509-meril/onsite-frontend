import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Cards from "../components/Cards";
// import Event_Monitoring from "../components/Onsit_Event_Monitoring_List";
import DashbaordTable from "../components/DashbaordTable";
const page = () => {
  return (
    <div>
      <div className="col-span-4 ">
        <div className="">
          <Cards />
        </div>
        <DashbaordTable />
      </div>
    </div>
  );
};

export default page;
