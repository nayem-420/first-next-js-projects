import Link from "next/link";
import React from "react";

const DashboardLayouts = ({ children }) => {
  return (
    <div className="grid grid-cols-12 gap-5 min-h-screen">
      <div className="col-span-3 border-r-2">
        <h2 className="font-bold text-xl mb-4">Navigation</h2>
        <div className="grid grid-cols space-y-3">
          <Link
            className="px-2 py-4 bg-gray-500 w-full rounded-xl text-center"
            href={"/dashboard/add-story"}
          >
            Add Story
          </Link>
          <Link
            className="px-2 py-4 bg-gray-500 w-full rounded-xl text-center"
            href={"/dashboard/my-profile"}
          >
            My Profile
          </Link>
          <Link
            className="px-2 py-4 bg-gray-500 w-full rounded-xl text-center"
            href={"/dashboard/settings"}
          >
            Settings
          </Link>
        </div>
      </div>
      <div className="col-span-9">{children}</div>
    </div>
  );
};

export default DashboardLayouts;
