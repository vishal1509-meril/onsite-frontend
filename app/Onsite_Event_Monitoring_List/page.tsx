'use client'
import React, {useState} from "react";
import Question from "../components/Question";
import PopUp from "../components/PopUp";
import Image from "next/image";




type OnsiteEventMonitoringData = {
  event_type: string,
  event_name: string,
  event_venue: string,
  mats_number:string,
  from_date:string,
  to_date:string,
  location_check_1:string,
  location_comment_1:string,
  location_check_2:string,
  location_comment_2:string,
  meals_check_1:string,
  meals_comment_1:string,
  meals_check_2:string,
  meals_comment_2:string,
  speaker_check_1:string,
  speaker_comment_1:string,
  speaker_check_2:string,
  speaker_comment_2:string,
  post_activity_check_1:string,
  post_activity_comment_1:string,
  post_activity_check_2:string,
  post_activity_comment_2:string,
  post_activity_check_3:string,
  post_activity_comment_3:string,
  post_activity_check_4:string,
  post_activity_comment_4:string,
  summary_check_1:string,
  summary_comment_1:string,
  overall_feedback:string,
}
const page = () => {
  const data = [
    {
      title: "Location :",
      question:
        "Was the event venue appropriate and in accordance to Meril Compliance guideline?",
        location_check_1: true,
        location_comment_1: "comment_1",
    },
    {
      // title: "question 2",
      question:
        "Was there any event banner? (It should be in accordance with event)?",
        location_check_2: false,
        location_comment_2: "comment_2",
    },
    {
      title: "Meals and entertainment :",
      question: "Where the meal provided during event?",
      meals_check_1: "NA",
      meals_comment_1: "comment_3",
    },
    {
      // title: "question 3",
      question:
        "Was the event free from any gifts provided to presenteres  or attendees?",
        meals_check_2: "NA",
        meals_comment_2: "comment_3",
    },
    {
      title: "Speaker :",
      question:
        "Was the speaker and Topic consistent with the even application?",
        speaker_check_1: "NA",
        speaker_comment_1: "comment_3",
    },
    {
      // title: "question 3",
      question:
        "Any Honorarium payment to Speaker or Prior MATS approval in place fro honorarium(service) feees to speaker?",
        speaker_check_2: "NA",
        speaker_comment_2: "comment_3",
    },
    {
      title: "Post Activity documnets review :",
      question:
        "Signed attendance sheet uploaded in MATS request Check that no. of attendee matches the seen during onsite monitoring?",
        post_activity_check_1: "NA",
        post_activity_comment_1: "comment_3",
    },
    {
      // title: "question 3",
      question: "Proof of payment of Speaker?",
      post_activity_check_2: "NA",
      post_activity_comment_2: "comment_3",
    },
    {
      // title: "question 3",
      question: "Proof of payment of Vendors?",
      post_activity_check_3: "NA",
      post_activity_comment_3: "comment_3",
    },
    {
      // title: "question 3",
      question: "Supporting documents for the reimbursement of expense",
      post_activity_check_4: "NA",
      post_activity_comment_4: "comment_3",
    },
    {
      title: "Summery & Conclusion :",
      question:
        "Any deviation/violation observed during event and / or in any documents",
        summary_check_1: "NA",
        summary_comment_1: "comment_3",
    },
    {
      title: "Overall Feedback :",
      // question: "Any deviation/violation observed during event and / or in any documents",
      // checked_1: "NA",
      checked:false,
      overall_feedback: "comment_3",
    },
  ];
  const [fromData, SetFromData] = useState<OnsiteEventMonitoringData>({
    event_type:"",
    event_name:"",
    event_venue:"",
    mats_number:"",
    from_date:"",
    to_date:"",
    location_check_1:"",
    location_comment_1:"",
    location_check_2:"",
    location_comment_2:"",
    meals_check_1:"",
    meals_comment_1:"",
    meals_check_2:"",
    meals_comment_2:"",
    speaker_check_1:"",
    speaker_comment_1:"",
    speaker_check_2:"",
    speaker_comment_2:"",
    post_activity_check_1:"",
    post_activity_comment_1:"",
    post_activity_check_2:"",
    post_activity_comment_2:"",
    post_activity_check_3:"",
    post_activity_comment_3:"",
    post_activity_check_4:"",
    post_activity_comment_4:"",
    summary_check_1:"",
    summary_comment_1:"",
    overall_feedback:"",

  });

  const handleChange = (e: any) => {
    const {name,value} = e.target;
    console.log(name,value)
    SetFromData(prev => ({ ...prev, [name]: value}));
  };
  const handleSubmit = () => {
    console.log('From Data:', fromData)
  }
  const [showPopup, setShowPopup] = useState(false);

  const openPopup = () => {
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };
const login_user = "Vishal Desai"

const today_date = new Date()
const formatted_date = today_date.toISOString().split("T")[0]


  return (
    <div className="p-7 w-full  h-full">
      <div className="grid grid-cols-2 gap-x-25 gap-y-4 ">
        <div className="flex flex-col gap-3 w-full">
          <label>Event Type</label>
          <input
            type="text"
            name="event_type"
            placeholder="Enter Event Type"
            value={fromData?.event_type}
            onChange={handleChange}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>Event Name </label>
          <input
            type="text"
            name="event_name"
            value={fromData.event_name}
            onChange={handleChange}
            placeholder="Enter Event Name"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>Event Venue</label>
          <input
            type="text"
            name="event_venue"
            value={fromData.event_venue}
            onChange={handleChange}
            placeholder="Enter Event Venue"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>MATS Number </label>
          <input
            type="text"
            name="mats_number"
            value={fromData.mats_number}
            placeholder="Enter MATS Number"
            onChange={handleChange}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>From Date</label>
          <input
            type="date"
            name="from_date"
            value={fromData.from_date}
            onChange={handleChange}
            placeholder="Select From Date"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 cursor-pointer"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>To Dates </label>
          <input
            type="date"
            name="to_date"
            value={fromData.to_date}
            onChange={handleChange}
            placeholder="Select To Date"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40 cursor-pointer"
          ></input>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <label>Upload File </label>
          <div className="w-full border-2 border-dashed h-full p-2 rounded-xl flex gap-4 cursor-pointer" onClick={openPopup}>
            <Image
              src={"/uploadfile.svg"}
              alt="uploadfile"
              width={30}
              height={30}
            />
            <span className="text-[#BCBCBC]">Upload File</span>
          </div>
        </div>
      </div>
      <div className="h-[1px] w-full bg-gray-200 mt-6"></div>
      {/* <hr className="mt-6"></hr> */}
      {data.map((item, index) => (
        <div key={index}>
          <Question question={item} />
        </div>
      ))}
      <div>
        <h1 className="text-[20px] mt-3 font-bold pb-3">
          On-site Evaluator Name :
        </h1>
        <div className="grid grid-cols-2 gap-25">
          <input
            type="text"
            value={login_user}
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
          ></input>
          <input
            type="date"
            className="border-1 border-[#000000]/40  rounded-xl p-3 opacity40"
            value={formatted_date}
            disabled
          ></input>
        </div>
        <div className="flex justify-end gap-3 py-10">
          <button
          onClick={handleSubmit}
          className="bg-green-500 hover:bg-green-700 cursor-pointer  text-white font-bold px-6 py-2 rounded-md">
            Submit
          </button>
        </div>
      </div>

      {showPopup && (
        <PopUp onClose={closePopup} />
      )}
    </div>
  );
};

export default page;
