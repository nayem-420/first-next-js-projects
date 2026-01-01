"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();
  const handleBtn = () => {
    const password = prompt("Enter Your Password");
    if (password == "1234") {
      console.log(router);
      router.push("/dashboard");
    }
  };
  return (
    <div className="text-center space-y-5 bg-linear-60 to-sky-200 from-sky-500 p-8 rounded-lg text-black">
      <h2 className="text-6xl font-bold">Welcome to Dev-Story</h2>
      <button
        onClick={handleBtn}
        className="btn btn-primary py-3 px-4 bg-sky-500 text-black rounded-lg cursor-pointer hover:bg-amber-400 hover:text-white duration-200"
      >
        Shared-Story
      </button>
    </div>
  );
};

export default Banner;
