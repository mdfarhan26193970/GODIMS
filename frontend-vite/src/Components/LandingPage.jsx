

import { Link } from 'react-router-dom';
import { ReactTyped } from 'react-typed'; // If this fails, try `import { Typed } from 'react-typed'`
import { useState } from "react";
const LandingPage = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div >

    <div className="py-6 w-full flex mt-10 sm:mt-0 justify-center items-center h-screen bg-gray-900" >
      <div className='flex flex-col md:flex-row  pt-10 justify-start h-full w-10/12'>
        <div className='w-full relative'>
          {/* Text Section */}
          <div className=" flex flex-col sm:absolute lg:top-48 gap-10 justify-center items-center animate-fade-slide-up ">
            <h1 className="font-Poppins  font-extrabold text-white sm:text-3xl md:text-4xl lg:text-[4rem] text-3xl text-center lg:text-left">

              {/* Main Heading */}
              <span className="lg:leading-16 w-full">
                <span>Digital Solutions</span> For <span className="text-blue-500">Your Growth </span>
              </span>Empowering

              {/* Typed Animation */}
              <div
                className="block text-md lg:text-[4rem] text-blue-500 sm:leading-16 capitalize"
              >
                <ReactTyped
                  strings={[
                    "Web Development",
                    "App Development",
                    "Social Media Marketing",
                    "SEO Services"
                  ]}
                  typeSpeed={50}
                  backSpeed={70}
                  loop
                />
              </div>
            </h1>

            {/* Button */}
            
            <div className="relative font-Montserrat inline-block gap-1 transition-transform transform  hover:shadow-2xl hover:bg-opacity-90 duration-300">
              <Link to="/service" className="  cursor-pointer">
                <button
                  className={`relative flex items-center gap-1 px-9 py-3 border-4 border-transparent text-lg font-semibold text-blue-500 bg-inherit rounded-full cursor-pointer overflow-hidden shadow-[0_0_0_2px_#3b82f6] transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 active:shadow-[0_0_0_4px_#3b82f6]  hover:text-white hover:shadow-[0_0_0_12px_transparent] group`}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Left Arrow */}
                  <svg
                    viewBox="0 0 24 24"
                    className={`absolute w-6 fill-white transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
                      isHovered ? "left-4 fill-[#212121]" : "-left-[25%]"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
                  </svg>

                  {/* Button Text */}
                  <span
                    className={`relative z-10 transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)] transform ${
                      isHovered ? "translate-x-3" : "-translate-x-3"
                    }`}
                  >
                    Get Started
                  </span>

                  {/* Expanding Circle */}
                  <span
                    className={`absolute top-1/2 left-1/2 bg-blue-500 rounded-full opacity-0 z-0 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isHovered ? "w-55 h-55 opacity-100" : "w-5 h-5"
                    }`}
                  ></span>

                  {/* Right Arrow */}
                  <svg
                    viewBox="0 0 24 24"
                    className={`absolute w-6 fill-blue-500 transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 ${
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

            <img src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1753685212/Growth_3_w0aghw.png' 
              alt='svg' className='block w-8 sm:w-0 md:w-20 absolute top-8 left-68 md:hidden 2xl:block xl:top-60 xl:left-180 fade-slide-up'
             />
        </div>


                      
          <div className=" w-full mt-5 animate-fade-slide-up flex justify-center items-start transition-transform duration-300">
            <img
              src="https://res.cloudinary.com/dr0cgvrva/image/upload/v1753678546/Growth_3_uraflj.gif"
              alt="Digital Solutions"
              className="max-w-62.5 sm:max-w-xs md:max-w-lg lg:max-w-xl"
            />
          </div>

      </div>
     </div>
      <div className='relative animate-fade-slide-up'>
        <img src="https://res.cloudinary.com/dr0cgvrva/image/upload/v1753683665/Growth_1_vkoejh.png" className='absolute sm:left-132 sm:-top-76 w-0 md:w-20 xl:w-32 float'
          alt='Background'
        />
      </div>
      <div className='relative animate-fade-slide-up'>
        <img src="https://res.cloudinary.com/dr0cgvrva/image/upload/v1753684589/Growth_2_cf5vb3.png" className='absolute w-32 sm:left-20 sm:-top-52 sm:w-48 md:w-96 -top-15 right-5 float sm:animate-none'
          alt='Background'
        />
      </div>
    </div>
  );
};

 

export default LandingPage;
