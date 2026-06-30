import React from 'react';
import { FaClock, FaUserFriends, FaPaintBrush, FaTrophy } from 'react-icons/fa';

const WhyChooseUsComponent = () => {
  return (
    <div className='w-full flex flex-col justify-center items-center '>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="#2563eb" fillOpacity="1" d="M0,96L480,192L960,32L1440,96L1440,320L960,320L480,320L0,320Z"></path>
      </svg>

      <div className='w-full bg-blue-600 justify-center items-center flex '>
        <div className="w-10/12 py-12 font-Poppins ">
          <div className="lg:flex items-center justify-between ">
            <div className="lg:flex-1 text-center lg:text-left">
              <h1 className="lg:text-5xl text-4xl font-extrabold leading-9 text-white">
                What Makes Us Unique
              </h1>
              <p className="text-lg leading-7 text-gray-200 mt-4 xl:w-7/12 w-full">
                Partner with us for innovative strategies, a dedicated team, customized solutions, and outstanding client satisfaction.
              </p>
              <div className="mt-6 md:mt-10 flex flex-wrap flex-row gap-6 lg:mt-6 2xl:mt-12">
                {[{
                  title: 'Timely Delivery',
                  description: 'We ensure projects are delivered on time without compromising quality.',
                  icon: <FaClock className="w-12 h-12 text-blue-600 transition-transform duration-300 group-hover:scale-125" />,
                }, {
                  title: 'User-Centric',
                  description: 'We prioritize user experience in all our solutions.',
                  icon: <FaUserFriends className="w-12 h-12 text-blue-600 transition-transform duration-300 group-hover:scale-125" />,
                }, {
                  title: 'Innovative Design',
                  description: 'Our designs are creative, captivating, and tailored to your needs.',
                  icon: <FaPaintBrush className="w-12 h-12 text-blue-600 transition-transform duration-300 group-hover:scale-125" />,
                }, {
                  title: 'Award-Winning',
                  description: 'We have been acknowledged for our outstanding achievements in the industry.',
                  icon: <FaTrophy className="w-12 h-12 text-blue-600 transition-transform duration-300 group-hover:scale-125" />,
                }].map((item, index) => (
                  <div key={index} className="flex items-center transition-transform duration-300 transform hover:scale-105 group bg-white rounded-lg p-6 hover:bg-gray-100 max-w-96">
                    <div className="flex-shrink-0 z-20 w-16 h-16 flex items-center justify-center mt-2 mr-3">
                      {item.icon}
                    </div>
                    <div className="flex items-start flex-col ml-6">
                      <h2 className="text-lg font-semibold text-start text-gray-800">{item.title}</h2>
                      <p className="text-sm md:text-md mt-2 text-gray-600 text-start">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex flex-1 justify-center mt-8">
              <img 
                src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1757056446/Growth_2_ajhj7i.gif'
                alt="side" 
                className="max-w-full h-auto rounded-lg" 
              />
            </div>
          </div>
        </div>
      </div>

      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="#2563eb" fillOpacity="1" d="M0,288L480,96L960,224L1440,128L1440,0L960,0L480,0L0,0Z"></path>
      </svg>
    </div>
  );
};

export default WhyChooseUsComponent;
