import React, { useCallback, useState } from "react";
import Child from "./Child";

const UseCallback = () => {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // useCallback -> function reference cache रहेगा जब तक [] dependencies नहीं बदलती
  const handleClick = useCallback(() => {
    console.log("Button Handle");
  }, []);

  return (
    <div
      className="w-[100vw] h-[100vh] transition-all ease-linear duration-300 flex flex-col items-center justify-center gap-4"
      style={{
        background: darkMode ? "#000" : "#fff",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <h1 className="text-[3rem] font-bold">UseCallback Hook</h1>
      <h2 className="text-[2rem] font-semibold">{count}</h2>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-[#026463] py-2 px-4 rounded-md font-semibold cursor-pointer"
        >
          Count +1
        </button>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-[#4444ff] py-2 px-4 rounded-md font-semibold cursor-pointer"
        >
          Toggle Theme
        </button>
      </div>

      {/* Child Component */}
      <Child onClick={handleClick} />
    </div>
  );
};

export default UseCallback;
