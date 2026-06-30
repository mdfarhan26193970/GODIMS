import React from 'react';
// import img1 from `${process.env.PUBLIC_URL}/assets/Images/team[1].png`;
import { Link } from 'react-router-dom';
// import { MdOutlineArrowOutward } from 'react-icons/md';
import { useState } from "react";
const AboutComponent = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div className='w-full flex justify-center items-center my-20 sm:my-40'>

      <div className="w-10/12 2xl:mx-auto lg:py-16  md:py-12  py-9 " style={{ fontFamily: "'Archivo', sans-serif" }}>
        <p className="font-normal text-md md:text-xl leading-3 text-gray-500 cursor-pointer pb-2">About Us</p>

        <div className="flex lg:flex-row flex-col lg:gap-8 sm:gap-10 gap-12">
          <div className="w-full lg:w-6/12">
            <h2 className="w-full font-bold lg:text-4xl text-xl lg:leading-10  md:leading-9">
              Transforming Visions into Reality: Experience the <span className="text-blue-700">Godims</span> Advantage!
            </h2>
            <p className="text-sm text-justify  md:text-lg leading-6 text-gray-600 mt-6 ml-0 lg:ml-1">
              At Godims, we don’t just create websites; we build digital experiences that resonate. Our mission is to empower businesses of all sizes with innovative solutions tailored to their unique challenges. With a passionate team of skilled professionals, we harness the latest technologies to deliver cutting-edge web applications, mobile solutions, and creative designs that captivate and engage. Whether you’re a burgeoning startup or an established enterprise, we are committed to fostering your growth in the ever-evolving digital landscape. Join us in shaping your online journey, and let’s achieve greatness together.
            </p>
            <div className="relative my-10 font-Montserrat inline-block gap-1 transition-transform transform  hover:shadow-2xl hover:bg-opacity-90 duration-300">
              <Link to="/service" className="  cursor-pointer">
                <button
                  className={`relative flex items-center gap-1 px-5 py-1 md:px-9 md:py-3 border-4 border-transparent text-lg font-semibold text-blue-500 bg-inherit rounded-full cursor-pointer overflow-hidden shadow-[0_0_0_2px_#3b82f6] transition-all duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 active:shadow-[0_0_0_4px_#3b82f6]  hover:text-white hover:shadow-[0_0_0_12px_transparent] group`}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Left Arrow */}
                  <svg
                    viewBox="0 0 24 24"
                    className={`absolute w-3 md:w-6 fill-white transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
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
                    Why Wait?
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
                    className={`absolute w-4 md:w-6 fill-blue-500 transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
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
          
          <div className="w-full lg:w-6/12 relative">
            <img className="w-full rounded-lg object-cover lg:relative lg:-top-10" src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1757051985/Growth_vjeqro.gif' alt="team" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutComponent;
