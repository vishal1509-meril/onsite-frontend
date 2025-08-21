"use client";
import React from "react";
import { useState } from "react";

const Question = ({ ...props }) => {
  // const [clicked, setCLickedNo] = useState(false);
  // const [clickedYes, setCLickedYes] = useState(false);
  // const [clickedNa, setCLickedNa] = useState(false);
  const [selected, setSelected] = useState("");
  const handleInputField = (e:any) => {
    
  };

  return (
    <div className="py-4">
      {props.question.title && (
        <h1 className="text-[20px] mt-3 font-bold pb-3">
          {props.question.title}
        </h1>
      )}
      <h3 className="text-[18px] mt-1 font-bold ">{props.question.question}</h3>
      {!props.question.checked &&
      <div
        className="pt-3 flex gap-5"
        onClick={() => console.log(props.question.checked_1)}
      >
       <button
          className={`border-black border-1 px-5 py-0.5 rounded-sm font-semibold cursor-pointer ${
            selected === "no" ? "bg-red-500 border-none text-white" : "bg-white"
          }`}
          onClick={() => setSelected(selected === "no" ? "" : "no")}
        >
          No
        </button>
        <button
          className={`border-black border-1 px-5 py-0.5 rounded-sm font-semibold cursor-pointer ${
            selected === "yes"
              ? "bg-green-500 border-none text-white"
              : "bg-white"
          }`}
          onClick={() => setSelected(selected === "yes" ? "" : "yes")}
        >
          Yes
        </button>
        <button
          className={`border-black border-1 px-4 py-0.5 rounded-sm font-semibold cursor-pointer ${
            selected === "na"
              ? "bg-gray-500 border-none text-white"
              : "bg-white"
          }`}

          onClick={() => setSelected(selected === "na" ? "" : "na")}
        >
          #NA
        </button>
      </div>}
      <div className="pt-5 w-full">
        <input
          type="text"
          placeholder="Comments"
          onChange={(e) => handleInputField(e)}
          name={props.question.comment_1}
          value={""}
          // value={""}
          // name={nshdhy}
          className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 w-full"
        ></input>
      </div>
    </div>
  );
};

export default Question;
