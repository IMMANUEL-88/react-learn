import React, { useState } from "react";

const Switch = () => {
  const [isOn, SetIsOn] = useState(false);
  return (
    <div
      className={` ${
        isOn ? "bg-yellow-200" : "bg-slate-600"
      } flex h-screen justify-center items-center`}
    >
      <button className="cursor-pointer">
        <div
          onClick={() => isOn && SetIsOn(!isOn)}
          className={`${isOn ? "bg-slate-300" : "bg-slate-400"} h-10 w-8`}
        ></div>
        <div
          onClick={() => isOn || SetIsOn(!isOn)}
          className={`${isOn ? "bg-slate-400" : "bg-slate-300"} h-10 w-8`}
        ></div>
      </button>
    </div>
  );
};

export default Switch;
