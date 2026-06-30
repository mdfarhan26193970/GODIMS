import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from "react";
// import { MdOutlineArrowOutward } from 'react-icons/md';

const BestSolution = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <section className="px-4 md:px-6 flex flex-col my-36 justify-center items-center w-full lg:px-10 py-3 font-archivo relative  z-10 ">
      <>
        <img src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1756047405/Growth_2_rerwc0.png' alt="graphic" className="w-full md:w-1/4  transition-transform duration-300 ease-in-out transform  absolute -z-10 right-0 md:right-10 -top-20 md:-top-36 float"/>
      </>
      <div className="flex w-10/12  flex-col md:flex-row justify-between items-center gap-10 ">
        <img 
          src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1756048219/Growth_3_bcpc1d.png' 
          alt="Empowering your vision with solutions" 
          className="w-full md:w-1/2  transition-transform duration-300 ease-in-out transform  hidden md:block"
        />

        <div className="w-full md:w-1/2">
          <h3 className="mt-4 md:mt-8 text-xl sm:text-2xl font-semibold text-gray-700" id="team">Our Expertise</h3>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-2 md:mt-3 lg:mt-4">
            Empowering Your<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500  transition duration-300 ease-in-out">
              Vision
            </span>{" "}
            With <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500  transition duration-300 ease-in-out">
              Cutting-Edge
            </span>{" "}
            Solutions
          </h1>

          <p className="mt-3 md:mt-2 text-sm md:text-xl lg:mt-4 text-justify">
            At Godims, we deliver a complete suite of digital solutions designed to elevate your brand and drive meaningful success. From custom website and app development to secure hosting, innovative web design, and seamless domain management, we handle all your digital needs with precision and expertise. Our dedicated team blends creativity and technology to craft solutions that perfectly align with your business goals, empowering you to grow and thrive in today’s competitive digital landscape.
          </p>

          <div className="mt-5 md:mt-3 lg:mt-5 flex flex-col md:flex-row items-center gap-4 justify-center">
            {/* Button */}
            
            <div className="relative font-Montserrat inline-block gap-1 transition-transform transform  hover:shadow-2xl hover:bg-opacity-90 duration-300">
              <Link to="/service" className="  cursor-pointer">
                <button
                  className={`relative flex items-center gap-1 px-9 py-3 border-4 border-transparent text-lg font-semibold text-blue-500 bg-inherit rounded-full cursor-pointer overflow-hidden shadow-[0_0_0_2px_#3b82f6] transition-all duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 active:shadow-[0_0_0_4px_#3b82f6]  hover:text-white hover:shadow-[0_0_0_12px_transparent] group`}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Left Arrow */}
                  <svg
                    viewBox="0 0 24 24"
                    className={`absolute w-6 fill-white transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
                      isHovered ? "left-4 fill-[#212121]" : "-left-[25%]"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
                  </svg>

                  {/* Button Text */}
                  <span
                    className={`relative z-10 transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] transform ${
                      isHovered ? "translate-x-3" : "-translate-x-3"
                    }`}
                  >
                    Get Started
                  </span>

                  {/* Expanding Circle */}
                  <span
                    className={`absolute top-1/2 left-1/2 bg-blue-500 rounded-full opacity-0 z-0 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isHovered ? "w-[220px] h-[220px] opacity-100" : "w-[20px] h-[20px]"
                    }`}
                  ></span>

                  {/* Right Arrow */}
                  <svg
                    viewBox="0 0 24 24"
                    className={`absolute w-6 fill-blue-500 transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
                      isHovered ? "-right-[25%] fill-[#212121]" : "right-4"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
                  </svg>
                </button>
              </Link>
            </div>
            
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestSolution;
