import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="flex text-4xl space-x-6 items-center">
      <button
        onClick={() => setCount(count-1)}
        className="p-3 bg-red-500 rounded-lg"
      >
        <i class="fa-solid fa-minus"></i>
      </button>
      <div>{count}</div>
      <button onClick={() => setCount(count+1)} className="p-3 bg-green-500 rounded-lg">
        <i class="fa-solid fa-plus"></i>
      </button>
    </div>
  );
};

export default Counter;
