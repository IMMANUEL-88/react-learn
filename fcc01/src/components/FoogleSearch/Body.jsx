import React from "react";

const Body = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-orange-100 h-auto space-y-8">
      <div className="text-orange-500 text-7xl ">Foogle</div>
      <div className="flex bg-orange-200 p-5 w-96 border border-orange-400 rounded-full">
        <i className="fa-solid fa-magnifying-glass text-lg text-orange-400"></i>
        <input className="bg-orange-200 flex-1" type="text" />
      </div>
      <div className="flex text-indigo-600 text-lg space-x-4">
        <button className="bg-indigo-200  rounded-lg px-4 py-2">
          Foogle Search
        </button>
        <button className="bg-indigo-200  rounded-lg px-4 py-2">
          Image Search
        </button>
      </div>
    </div>
  );
};

export default Body;
