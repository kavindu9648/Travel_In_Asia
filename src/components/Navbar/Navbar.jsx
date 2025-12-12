import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="fixed top-0  w-full bg-white text-black shadow-md">
        <div className="container mx-auto bg-[#0287a8] text-white p-4">
          <div className="py-0.5 sm:block hidden">
            <div className="flex justify-between">
              <p>20% off on next booking</p>
              <p className="text-right">Mobile No +940766723151</p>
            </div>
          </div>
        </div>
        <div className="container mx-auto py-3 sm:py-0">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div>
              <Link to="/">
                <img src="/logo.png" alt="Logo" className="w-28" />
              </Link>
            </div>
            {/*Navlinks Section */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
