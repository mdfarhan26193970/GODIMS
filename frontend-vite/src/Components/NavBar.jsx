import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { MdOutlineArrowOutward, MdMenu, MdClose } from 'react-icons/md';
import axios from '../axios';
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


// const API = "http://localhost:5000";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // 🔐 Check login on mount
  // useEffect(() => {
  //   const fetchUser = async () => {
  //     try {
  //       const res = await axios.get("/api/auth/me");
  //       setUser(res.data.user);
  //     } catch (err) {
  //       setUser(null);
  //       console.error("Failed to fetch user", err);
  //     }
  //   };

  //   fetchUser();
  // }, []);

  // 🔓 Logout
  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");

      // remove user from state / context here
      setUser(null);

      navigate("/"); // redirect after logout
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  // Scroll Hide/Show Navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 50); // toggle blur effect

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false); // scroll down → hide
      } else {
        setShowNavbar(true); // scroll up → show
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div className={`fixed flex justify-center items-center top-0 w-full z-50 transition-all duration-500 ease-in-out ${
      showNavbar ? 'translate-y-0' : '-translate-y-full'
    } ${scrolled ? 'bg-gray-900/80 backdrop-blur-md shadow-md' : 'bg-gray-900'}`}>
      <nav className="flex w-10/12 flex-row font-Montserrat justify-between   font-semibold items-center relative navbar">
        {/* Logo Section */}
        <div className="group inline-block relative ">
          <Link to="/">
            <img
              src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1753601169/logo_nixme6.png' // Updated to use PUBLIC_URL
              alt="logo"
              className="w-[200px] md:w-[250px]"
            />
          </Link>
          {/* <div className="absolute inset-0 rounded-lg bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div> */}
        </div>

        {/* Menu Links (hidden on mobile) */}
        <ul className="flex-row justify-between items-center text-white gap-8 font-semibold text-lg ml-10 hidden lg:flex">
          <li className="relative group">
            <Link to="/" className="hover:text-white transition duration-300 ease-in-out transform group-hover:scale-105">
              Home
            </Link>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>
          <li className="relative group">
            <Link to="/about" className="hover:text-white transition duration-300 ease-in-out transform group-hover:scale-105">
              About
            </Link>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>
          <li className="relative group">
            <Link to="/service" className="hover:text-white transition duration-300 ease-in-out transform group-hover:scale-105">
              Service
            </Link>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>
          <li className="relative group">
            <Link to="/projects" className="hover:text-white transition duration-300 ease-in-out transform group-hover:scale-105">
              Projects
            </Link>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>
          <li className="relative group">
            <Link to="/contact" className="hover:text-white transition duration-300 ease-in-out transform group-hover:scale-105">
              Contact Us
            </Link>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </li>
          {/* 🔥 Role Based Nav Item */}
            {user && (
              <li className="relative group">
                <Link
                  to={user.role === "ADMIN" ? "/dashboard" : "/profile"}
                  className="hover:text-white transition duration-300 ease-in-out transform group-hover:scale-105"
                >
                  {user.role === "ADMIN" ? "Dashboard" : "Profile"}
                </Link>
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </li>
            )}
          {/* 🔥 Conditional Login/Logout */}
          <div>

            {!user ? (
              <div className='relative font-Montserrat inline-block gap-1 transition-transform transform  hover:shadow-2xl hover:bg-opacity-90 duration-300'>
                <button
                  onClick={() => navigate("/login")}
                  className="flex flex-row items-center text-lg gap-3 font-medium bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full shadow-lg transition duration-300 md:hidden lg:flex"
                >
                  <span className="text-white font-semibold">Login</span>
                  <MdOutlineArrowOutward className="text-white z-10 transform" />
                </button>
                {/* Decorative Background Skew */}
              <span className="w-10 h-16 bg-green-500 absolute -top-[5px] right-5 transform -skew-x-12 rounded-sm shadow-md"></span>
              </div>
            ) : (
              <div className='relative font-Montserrat inline-block gap-1 transition-transform transform  hover:shadow-2xl hover:bg-opacity-90 duration-300'>
                <button
                  onClick={handleLogout}
                  className="flex flex-row items-center text-lg gap-3 font-medium bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full shadow-lg transition duration-300 md:hidden lg:flex"
                >
                  <span className="text-white font-semibold">Logout</span>
                  <MdOutlineArrowOutward className="text-white z-10 transform" />
                </button>
                {/* Decorative Background Skew */}
                <span className="w-10 h-16 bg-green-500 absolute -top-[5px] right-5 transform -skew-x-12 rounded-sm shadow-md"></span>
              </div>
            )}

            

          </div>

          {/* <div className="relative font-Montserrat inline-block gap-1 transition-transform transform  hover:shadow-2xl hover:bg-opacity-90 duration-300">
            <Link to="/login" className="relative md:hidden lg:flex cursor-pointer">
              <button className="flex flex-row items-center text-lg gap-3 font-medium bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full shadow-lg transition duration-300">
                <h1 className="text-white font-semibold">Login &nbsp;</h1>
                <MdOutlineArrowOutward className="text-white z-10 transform" />
              </button>
            </Link>
            <span className="w-10 h-16 bg-green-500 absolute -top-[5px] right-5 transform -skew-x-12 rounded-sm shadow-md"></span>
          </div> */}
          
        </ul>

        {/* Menu Icon for Mobile */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-3xl text-blue-600 focus:outline-none"
        >
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>

        {/* Mobile Menu (dropdown) */}
        {menuOpen && (
  <div className="lg:hidden absolute top-16 left-0 w-full z-50">
    
    {/* Background */}
    <div className="bg-white/95 backdrop-blur-md shadow-2xl rounded-b-3xl border-t border-gray-200 animate-slideDown">
      
      <ul className="flex flex-col px-6 py-6 space-y-5 font-semibold text-lg text-gray-800">
        
        {[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Service", path: "/service" },
          { name: "Projects", path: "/projects" },
          { name: "Contact Us", path: "/contact" },
          ...(user
          ? [
              {
                name: user.role === "ADMIN" ? "Dashboard" : "Profile",
                path: user.role === "ADMIN" ? "/dashboard" : "/profile",
              },
            ]
          : []),
        ].map((item) => (
          <li key={item.name}>
            <Link
              to={item.path}
              onClick={toggleMenu}
              className="block py-3 px-4 rounded-xl transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
            >
              {item.name}
            </Link>
          </li>
        ))}

        <div className="h-px bg-gray-200 my-2"></div>

        <li>
          {!user ? (
            <Link
              to="/login"
              onClick={toggleMenu}
              className="block text-center bg-blue-600 text-white py-3 rounded-xl shadow-md hover:bg-blue-700 transition-all duration-300"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={async () => {
                await handleLogout();
                toggleMenu();
              }}
              className="w-full text-center bg-red-500 text-white py-3 rounded-xl shadow-md hover:bg-red-600 transition-all duration-300"
            >
              Logout
            </button>
          )}
        </li>

      </ul>
    </div>
  </div>
)}
        
      </nav>
    </div>
  );
};

export default Navbar;
