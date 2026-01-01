import React from "react";

const Title = ({ children }) => {
  return (
    <div className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-2 rounded-lg">
      <h2 className="text-4xl font-bold text-black">{children}</h2>
    </div>
  );
};

export default Title;
