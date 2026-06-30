import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineArrowOutward } from "react-icons/md";

const ServicesBlock = () => {
  // Define image paths relative to the public directory
  const firstLinkImages = [
    `${process.env.PUBLIC_URL}/assets/Images/phone1.png`,
    `${process.env.PUBLIC_URL}/assets/Images/phone2.png`,
    `${process.env.PUBLIC_URL}/assets/Images/phone3.png`,
  ];
  const secondLinkImages = [
    `${process.env.PUBLIC_URL}/assets/Images/1.png`,
    `${process.env.PUBLIC_URL}/assets/Images/2.png`,
    `${process.env.PUBLIC_URL}/assets/Images/3.png`,
    `${process.env.PUBLIC_URL}/assets/Images/4.png`,
    `${process.env.PUBLIC_URL}/assets/Images/5.png`,
  ];
  
  const [firstLinkIndex, setFirstLinkIndex] = useState(0);
  const [secondLinkIndex, setSecondLinkIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const firstLinkInterval = setInterval(() => {
      setFade(true); // Trigger fade-out
      setTimeout(() => {
        setFirstLinkIndex((prevIndex) => (prevIndex + 1) % firstLinkImages.length);
        setFade(false); // Trigger fade-in
      }, 500); // 500ms for fade duration
    }, 3000);

    const secondLinkInterval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setSecondLinkIndex((prevIndex) => (prevIndex + 1) % secondLinkImages.length);
        setFade(false);
      }, 500);
    }, 3000);

    return () => {
      clearInterval(firstLinkInterval);
      clearInterval(secondLinkInterval);
    };
  }, [firstLinkImages.length, secondLinkImages.length]);

  return (
    <div className='flex flex-col items-center justify-center w-full'>

      <div className="flex flex-col w-10/12 lg:flex-row gap-10 mt-10 py-3  px-6 lg:px-10 font-archivo">
        {/* First Link Section */}
        <div className="flex flex-col  relative">
          <Link
            to="/about"
            className="bg-gradient-to-tl from-orange-500 to-yellow-400 rounded-3xl flex flex-col justify-between h-full p-5 transition-transform transform  hover:shadow-lg"
          >
            {/* Positioned WORKS heading with icon inline */}
            <div className="absolute top-5 left-5 flex items-center text-sm md:text-xl text-black z-10 transition-transform transform">
              <h1 className="text-xs md:text-xl">About</h1> {/* Smaller text on mobile */}
              <MdOutlineArrowOutward className="ml-1 transform scale-75 md:scale-100" /> {/* Smaller icon on mobile */}
            </div>
            <div className="flex-grow flex justify-center items-center">
              {/* Add responsive image class */}
              <img className={`rounded-3xl ${fade ? 'fade' : ''} w-auto md:w-auto`} src={firstLinkImages[firstLinkIndex]} alt="About" />
            </div>
          </Link>
        </div>

        {/* Second Link Section */}
        <div className="flex flex-col relative">
          <Link
            to="/service"
            className="bg-gradient-to-br from-green-500 to-blue-500  hover:shadow-lg rounded-3xl flex flex-col justify-between h-full p-5 transition-transform transform"
          >
            {/* Positioned SERVICES heading with icon inline */}
            <div className="absolute top-5 left-5 flex items-center text-sm md:text-xl text-white z-10 transition-transform transform">
              <h1 className="text-xs md:text-xl">Services</h1> {/* Smaller text on mobile */}
              <MdOutlineArrowOutward className="ml-1 transform scale-75 md:scale-100" /> {/* Smaller icon on mobile */}
            </div>
            <div className="flex-grow flex justify-center items-center">
              <img className={`rounded-3xl translate-y-4 ${fade ? 'fade' : ''}`} src={secondLinkImages[secondLinkIndex]} alt="Services" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServicesBlock;
