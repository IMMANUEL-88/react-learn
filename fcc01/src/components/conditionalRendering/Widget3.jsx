import React, { useState } from "react";

const Widget3 = () => {
  const [showIcon, setShowIcon] = useState(false);
  return (
    <div className="flex flex-col items-center bg-violet-100 border border-violet-300 p-8 rounded-lg m-2">
      {showIcon && (
        <i class="fa-solid fa-wifi text-purple-500 text-4xl mb-4"></i>
      )}
      <button
        onClick={() => setShowIcon(!showIcon)}
        className="bg-violet-500 px-6 py-3 rounded-full"
      >
        Click Me
      </button>
    </div>
  );
};

export default Widget3;
