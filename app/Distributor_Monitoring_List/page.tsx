"use client";
import React, { useState } from "react";
import Questions_Distributor from "../components/Questions_Distributor";

const pages = () => {
  const data = [
    {
      title: "1. Compliance Officer",
      question:
        "Do you have a person that is dedicated to ensure compliance within your company?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      title: "2. Anti-Corruption/Anti-Bribery Policy",
      question:
        "A) Do you have a company policy regarding anti-corruption/anti-bribery compliance?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "2. Anti-Corruption/Anti-Bribery Policy",
      question: "B) Is ACAB policy communicated to all employees?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      title: "3.Training",
      question:
        "A) Have you, or anyone at youe company, attended compliance training conducted by Meril?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "3.Training",
      question:
        "B) Does your company conduct anti-corruuption training for the employees?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      title: "4.HCP interaction Policy",
      question:
        "A) Does your company have policy on interaction with HCP/HCO/Gos in place?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question: "B) Does your company incur any expense for Customer meal?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question:
        "C) Do you incur any expense for HCP/HCO/GOs entertainment?(entertainmnet include but not limited to sightseeing trips, retreats, socail events ect )",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question:
        "D) Does your company organize any training and educational event for HCPs?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question:
        "E) Does your company sponsor HCPs to attend scientific conference organized by 3rd party?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question:
        "F) Does your company have any service/consultancy agreement with HCPs?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question: "G) Does your company provide any gift to HCP/HCO/GOs",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question:
        "H) Does your company provide any charitable donation to any HCP/HCO/Gos?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
    {
      // title: "4.HCP interaction Policy",
      question:
        "I) Does your company provide any samples and/or free products to HCP/HCO/Gos?",
      checked_1: true,
      comment_1: "comment_1",
      comment_2: "comment_2",
      comment_3: "comment_3",
      comment_4: "comment_4",
      label_1: "Comments",
      label_2: "Observation",
      label_3: "Mitigation plan",
      label_4: "Risk Assessment Level",
    },
  ];
  return (
    <div className="p-7 w-full  h-full">
      <div className="grid grid-cols-2 gap-x-25 gap-y-4 ">
        <div className="flex flex-col gap-3 w-full">
          <label>Distributor Name:</label>
          <input
            type="text"
            // name="event_type"
            placeholder="Enter Distributor Name"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>Meril Company Name</label>
          <input
            type="text"
            placeholder="-Select Meril Company Name-"
            className="border-1 border-[#000000]/40  rounded-xl p-3 o xpacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>Region</label>
          <input
            type="text"
            placeholder="-Select Region-"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>Country</label>
          <input
            type="text"
            placeholder="-Select Country-"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>From Date</label>
          <input
            type="date"
            placeholder="Select From Date"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 cursor-pointer"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>To Dates </label>
          <input
            type="date"
            placeholder="Select To Date"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full cursor-pointer">
          <label>Upload File </label>
          <input
            type="file"
            // placeholder="Upload File"
            className="border-1 border-dashed border-[#000000]/40  rounded-xl p-3 opacity40 cursor-pointer"
          ></input>
        </div>
      </div>
      <hr className="mt-6"></hr>
      {data.map((item, index) => (
        <div key={index}>
          <Questions_Distributor questions_distributor={item} />
        </div>
      ))}
      <hr className="mt-5"></hr>
      <div className="grid grid-cols-2 gap-x-25 gap-y-4 mt-3">
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] mt-1 font-bold">Over all Observation Plan: </label>
          <input
            type="text"
            // name="event_type"
            placeholder="Comment"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] mt-1 font-bold">Over all Migration Plan: </label>
          <input
            type="text"
            // name="event_type"
            placeholder="Comment"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] mt-1 font-bold">Visit Conducted By: </label>
          <input
            type="text"
            // name="event_type"
            placeholder="Enter Name"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label className="text-[18px] mt-1 font-bold">Over all Risk Assessment Level </label>
          <input
            type="text"
            // name="event_type"
            placeholder="-Select"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
      </div>
      <div className="flex justify-end gap-3 py-10">
        <button className="bg-red-500 hover:bg-red-700 cursor-pointer text-white font-bold px-6 py-2 rounded-md">Reject</button>
        <button className="bg-green-500 hover:bg-green-700 cursor-pointer  text-white font-bold px-6 py-2 rounded-md">Reject</button>
      </div>
    </div>
  );
};

export default pages;
