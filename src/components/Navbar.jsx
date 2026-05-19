import React from "react";
import Logo from "../logo2.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full flex border rounded-xl space-x-8 items-center pl-2 py-5">
      <img className="w-[50px] h-[50pxpx]" src={Logo} alt="no" />

      <Link to="/" className="text-blue-500 text-2xl font-bold">
        MOVIES
      </Link>
      <Link to="/watchlist" className="text-blue-500 text-2xl font-bold">
        WATCHLIST
      </Link>
    </div>
  );
};

export default Navbar;
