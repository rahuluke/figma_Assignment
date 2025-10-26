import React, { useState } from "react";

const Widgets1 = () => {
  const [activeTab, setActiveTab] = useState("about");
  const tabs = ["about", "experiences", "recommended"];
  const activeIndex = tabs.indexOf(activeTab);

  return (
    <>
  <div className="relative w-full max-w-180 mt-6 mx-auto bg-[#353c44] backdrop-blur-md text-gray-100 rounded-xl shadow-xl/30 p-6 flex flex-col overflow-hidden h-auto md:h-[360px]">
      
      {/* Question mark icon */}
      <div className="absolute top-4 left-2 w-8 h-8 bg-gray-800/60 text-[#afb2b5] flex items-center justify-center border border-[#afb2b5] rounded-full text-lg font-bold cursor-pointer shadow-2xl">
        ?
      </div>

      {/* Tabs */}
  <div className="relative flex bg-black ml-7 mb-2 rounded-3xl p-1.5 w-[90%]">
        {/* Sliding feather shadow */}
        <div
          className="absolute top-0 bottom-0 rounded-2xl bg-[#28292e] shadow-[0_8px_25px_10px_rgba(0,0,0,0.6)] transition-all duration-500 ease-in-out"
          style={{
            width: `${100 / tabs.length}%`,
            left: `${(100 / tabs.length) * activeIndex}%`,
          }}
        ></div>

        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative flex-1 py-2 px-2 text-xl font-semibold capitalize rounded-2xl transition-all duration-200 z-10 ${
              activeTab === tab ? "text-white" : "text-[#75797c]"
            }`}
          >
            {tab === "about" ? "About Me" : tab}
          </button>
        ))}
      </div>

      {/* Static content (no scroll) */}
      <div className="flex-1 pr-3">
        <div className="space-y-4 text-sm text-[#afb2b5] leading-relaxed mt-6 px-10 text-xl rounded-full">
          <p>
           Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
           <br />
            I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...
          </p>
        </div>
      </div>

      {/* 🎨 Static ChatGPT-style scrollbar */}
      <div className="absolute top-[90px] right-[10px] w-[8px] h-[60%]">
        <div className="absolute top-0 w-full h-[30%] rounded-full mt-7 bg-gradient-to-b from-[#828283] via-zinc-500 to-zinc-600 shadow-md shadow-gray-900/80"></div>
      </div>
     
    </div>
     <div className="bg-[#3c3f44] inset-shadow-sm w-[70%] ml-[15%] h-1 mt-4"></div>
    </>
  );
};

export default Widgets1;
