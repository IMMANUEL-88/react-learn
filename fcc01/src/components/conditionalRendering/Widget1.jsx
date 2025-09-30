import { useState } from "react";

const Widget1 = () => {
  const [showIcon, setShowIcon] = useState(false);
  return (
    <div className="flex flex-col items-center bg-green-100 border border-green-300 p-8 rounded-lg m-2">
      {showIcon ? (
        <i class="fa-regular fa-face-smile text-teal-500 text-4xl mb-4"></i>
      ) : null}
      <button
        onClick={() => setShowIcon(!showIcon)}
        className="bg-teal-500 px-6 py-3 rounded-full"
      >
        Click Me
      </button>
    </div>
  );
};

export default Widget1;
