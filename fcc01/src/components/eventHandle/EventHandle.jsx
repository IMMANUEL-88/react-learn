import { useState } from "react";

const EventHandle = () => {
  const [message, setMessage] = useState("Click a button!!");
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="text-3xl text-stone-500">{message}</div>
      <div className="space-x-4 mt-4 text-white font-semibold">
        <button onClick={() => setMessage("Clicked Red!")} className="bg-red-500 px-4 py-2 rounded-lg">One</button>
        <button onClick={() => setMessage("Clicked Green!")} className="bg-green-500 px-4 py-2 rounded-lg">Two</button>
        <button onClick={() => setMessage("Clicked Blue!")} className="bg-blue-500 px-4 py-2 rounded-lg">Three</button>
      </div>
    </div>
  );
};

export default EventHandle;
