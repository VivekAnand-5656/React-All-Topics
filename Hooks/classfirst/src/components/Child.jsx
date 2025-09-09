import React from "react";

// Child component
const Child = ({ onClick }) => {
  console.log("👶 Child rendered"); // console में check करने के लिए
  return (
    <div className="flex flex-col items-center gap-2 mt-6">
      <h2 className="text-xl font-semibold">Child Component</h2>
      <button
        onClick={onClick}
        className="bg-[#f59e0b] py-2 px-4 rounded-md font-semibold cursor-pointer"
      >
        Child Button
      </button>
    </div>
  );
};

// React.memo -> अगर props नहीं बदले तो दोबारा render नहीं होगा
export default React.memo(Child);
