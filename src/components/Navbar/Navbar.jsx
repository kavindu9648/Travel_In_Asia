import React,{useState} from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";
import { HiMenuAlt3, HiMenuAlt1} from "react-icons/hi";

const dropdownLinks = [
  { name: "Our Services", link: "/gallery" },
  { name: "Top Brands", link: "/faq" },
  { name: "Location", link: "/contact" },
];

const getNavLinkClass = ({ isActive }) => (isActive ? "active" : "");

const Navbar = () => {
  const [showMenu, setShowMenu] = React.useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  return (
    <>
      <div className="fixed top-0 right-0 w-full bg-white text-black shadow-md">
        <div className=" bg-[#0287a8] text-white p-4">
          <div className="container py-0.5 sm:block hidden">
            <div className="flex justify-between">
              <p className="pl-50">20% off on next booking</p>
              <p className="text-right">Mobile No +940766723151</p>
            </div>
          </div>
        </div>
        <div className="container py-3 sm:py-0">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div>
              <Link to="/" onClick={() => window.scrollTo(0, 0)}>
                <img
                  src="/src/assets/react.svg"
                  alt=""
                  className="pl-50 h-16"
                />
              </Link>
            </div>
            {/*Navlinks Section */}
            <div className="hidden md:block">
              <ul className="flex items-center gap-6 ">
                <li className="py-4 hover:text-[#0287a8]">
                  <NavLink
                    className={getNavLinkClass}
                    to="/"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    Home
                  </NavLink>
                </li>
                <li className="py-4 hover:text-[#0287a8]">
                  <NavLink
                    className={getNavLinkClass}
                    to="/blogs"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    Blogs
                  </NavLink>
                </li>
                <li className="py-4 hover:text-[#0287a8]">
                  <NavLink
                    className={getNavLinkClass}
                    to="/places"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    Best Places
                  </NavLink>
                </li>
                <li className="py-4 hover:text-[#0287a8]">
                  <NavLink
                    className={getNavLinkClass}
                    to="/about"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    About
                  </NavLink>
                </li>
                {/*Drop Down Menu*/}
                <li className="py-4 relative group cursor-pointer">
                  <div className="dropdown flex items-center">
                    <span>Quick Links</span>
                    <span>
                      <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
                    </span>
                  </div>
                  <div className="absolute left-9 z-[99999] hidden group-hover:block shadow-md text-black w-[150px] bg-white p-2">
                    <ul>
                      {dropdownLinks.map((data) => (
                        <li key={data.name}>
                          <a
                            className="inline-block w-full rounded-md p-2 hover:bg-primary/20"
                            href={data.link}
                          >
                            {data.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
            {/* Book Now Button*/}
            <div>
              <button className="bg-[#0287a8] hover:bg-cyan-800 hover:text-white px-3 py-1 rounded-full">
                Book Now
              </button>
              {/*Mobile Hamberger Menu*/}
              <div className="md:hidden block">
                {showMenu ? (
                  <HiMenuAlt1
                    onClick={toggleMenu}
                    className="cursor-pointer
                     transition-all"
                    size={30}
                  />
                ) : (
                  <HiMenuAlt3
                    onClick={toggleMenu}
                    className="cursor-pointer
                     transition-all"
                    size={30}
                  />
                )}
                ,
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
