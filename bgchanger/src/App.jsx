import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {

  const [color, setcolor] = useState('olive')

  // function changeColor(color){
  //   setcolor(color);
  // }

  return (
    <div className=" w-screen h-screen" style={{backgroundColor: color}}>
      <div className="flex justify-center items-center">
        <div className="w-72 flex fixed bottom-8 justify-center items-center space-x-2 p-4 bg-white rounded-3xl shadow-2xl">
          <button className="bg-red-600 px-2 py-3 rounded-2xl shadow-2xl" onClick={() => setcolor('red')}>Button1</button>
          <button className="bg-green-600 px-2 py-3 rounded-2xl shadow-2xl" onClick={() => setcolor('green')}>Button2</button>
          <button className="bg-blue-600 px-2 py-3 rounded-2xl shadow-2xl" onClick={() => setcolor('blue')}>Button3</button>
        </div>
      </div>
    </div>
  );
}

export default App;
