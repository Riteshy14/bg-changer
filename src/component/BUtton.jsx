import { useState } from "react";

export function BUtton() {
  const [color, setcolor] = useState("black");
  return (
    <div className="w-full h-screen" style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap justify-center inset-x-0 bottom-10 ">
        <div className=" flex flex-wrap gap-4 px-4 py-3 bg-white rounded-full shadow-lg border-1 border-gray-300 shadow-black "> 
          <button
            onClick={() => setcolor("red")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-red-500  text-white"
          >
            Red
          </button>

          <button
            onClick={() => setcolor("yellow")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-yellow-200 "
          >
            Yellow
          </button>

        
          <button
            onClick={() => setcolor("black")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-black text-white"
          >
            Black
          </button>
       
          <button
            onClick={() => setcolor("orange")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-orange-400 text-white"
          >
            Orange
          </button>

          <button
            onClick={() => setcolor("green")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-green-600 text-white"
          >
            Green
          </button>
        
          <button
            onClick={() => setcolor("blue")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-blue-700 text-white"
          >
            Blue
          </button>

          <button
            onClick={() => setcolor("white")}
            className="p-2 w-20 text-xl border-black border-2 rounded-4xl bg-white text-black"
          >
            White
          </button>
          </div>
      </div>
    </div>
  );
}
