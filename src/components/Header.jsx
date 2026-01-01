import Link from "next/link";
import React from "react";
import NavLink from "./NavLink";

const Header = () => {
  return (
    <div className="px-4 py-3 border-b-2 border-gray-500 flex justify-between flex-wrap">
      <header>
        <Link href={"/"} className="text-lg font-bold">
          Dev-Story 🚀
        </Link>
      </header>

      <nav className="space-x-5">
        <NavLink href={"/about"}>About</NavLink>
        <NavLink href={"/stories"}>Story</NavLink>
        <NavLink href={"/dashboard"}>Dashboard</NavLink>
        <NavLink href={"/about/contact"}>Contact</NavLink>
        <NavLink href={"/about/teams"}>Teams</NavLink>
        <NavLink href={"/login"}>Login</NavLink>
      </nav>
    </div>
  );
};

export default Header;
