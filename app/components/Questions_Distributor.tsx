import React from "react";

const Questions_Distributor = ({ ...props }) => {
  return (
    <div className="py-4">
      {props.questions_distributor.title && (
        <h1 className="text-[20px] mt-3 font-bold pb-3">
          {props.questions_distributor.title}
        </h1>
      )}
      <h3 className="text-[18px] mt-1 font-bold ">
        {props.questions_distributor.question}
      </h3>
      <div
        className="pt-3 flex gap-5"
        onClick={() => console.log(props.questions_distributor.checked_1)}
      >
        <span className="border-black border-1 px-5 py-0.5 rounded-sm font-semibold">
          No
        </span>
        <span className="border-black border-1 px-5 py-0.5 rounded-sm font-semibold ">
          Yes
        </span>
        <span className="border-black border-1 px-5 py-0.5 rounded-sm font-semibold">
          NA
        </span>
      </div>
      <div className="pt-5 w-full  grid grid-cols-2 gap-x-25 gap-y-4">
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] font-bold">
            {props.questions_distributor.label_1}
          </label>
          <input
            type="text"
            placeholder="Comments"
            onChange={(e) => console.log(e.target.value)}
            name={props.questions_distributor.comment_1}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 w-full"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] font-bold">
            {props.questions_distributor.label_2}
          </label>
          <input
            type="text"
            placeholder="Observation"
            onChange={(e) => console.log(e.target.value)}
            name={props.questions_distributor.comment_2}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 w-full"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] font-bold">
            {props.questions_distributor.label_3}
          </label>
          <input
            type="text"
            placeholder="Mitigation Plan"
            onChange={(e) => console.log(e.target.value)}
            name={props.questions_distributor.comment_3}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 w-full"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] font-bold">
            {props.questions_distributor.label_4}
          </label>
          <input
            type="text"
            placeholder="-Select-"
            onChange={(e) => console.log(e.target.value)}
            name={props.questions_distributor.comment_4}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 w-full"
          ></input>
        </div>
      </div>
    </div>
  );
};

export default Questions_Distributor;
