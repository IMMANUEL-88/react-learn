import React, { useState } from "react";

const Widget2 = () => {
  const [btnColor, setBtnColor] = useState(false);
  return (
    <div className="bg-blue-100 border border-green-300 p-8 rounded-lg m-2">
      <button
        onClick={() => setBtnColor(!btnColor)}
        className={` px-6 py-3 rounded-full ${
          btnColor ? "bg-orange-500" : " bg-blue-500"
        }`}
      >
        Click Me
      </button>
    </div>
  );
};

export default Widget2;
