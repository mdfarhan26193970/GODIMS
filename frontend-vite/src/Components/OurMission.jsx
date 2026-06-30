import React from 'react';
import { FaUsers, FaRocket, FaHeadset } from 'react-icons/fa';

const MissionComponent = () => {
  return (
    <div className='w-full flex justify-center items-center mt-10 md:mt-20 mb-48 md:mb-96'>

      <div className="w-10/12 flex lg:flex-row flex-col md:gap-14 gap-16 justify-between lg:mt-20 mt-16">
        <div className="w-full ">
          <h2 className="font-bold lg:text-4xl text-3xl lg:leading-9 leading-7 text-gray-800">
            Our <span className="text-blue-700">Vision</span>
          </h2>
          <div className="text-sm md:text-lg flex flex-col gap-5 text-gray-600 mt-6 w-full ">

            <p >
              At Godims, our mission is to empower businesses and entrepreneurs with cutting-edge digital solutions that foster growth and success. We believe in the transformative potential of technology and design, and we are dedicated to helping our clients leverage this potential to achieve their goals.
              
            </p>
            <p>
              Our expert team, led by Dhruv Sharma and Manish, is committed to delivering outstanding results, merging creativity, technical expertise, and strategic insight to create impactful online experiences. We take the time to understand our clients' unique needs and objectives, collaborating closely with them to develop tailored solutions that surpass expectations.
            </p>
            <p>
              With an unwavering focus on quality, innovation, and client satisfaction, we aspire to be a trusted partner for businesses seeking to excel in the digital landscape. Our passion for excellence drives us to ensure our clients not only succeed but thrive in their respective markets.
            </p>
          </div>
        </div>

        <div className="w-full  ">
          <div className="flex flex-col justify-center lg:gap-12 gap-10">
            {/* Team Card */}
            <div className="flex p-4 shadow-md transition-transform transform hover:scale-105 duration-300">
              <div className="mr-6 text-blue-600">
                <FaUsers className="text-3xl" />
              </div>
              <div>
                <p className="font-semibold lg:text-2xl text-lg lg:leading-6 leading-5 text-gray-800">Our Talented Team</p>
                <p className="mt-2  md:font-normal text-sm md:text-base md:leading-6 text-gray-600">
                  Our talented and diverse team is dedicated to crafting outstanding digital solutions for each client.
                </p>
              </div>
            </div>

            {/* Board Card */}
            <div className="flex p-4 shadow-md transition-transform transform hover:scale-105 duration-300">
              <div className="mr-6 text-blue-600">
                <FaRocket className="text-3xl" />
              </div>
              <div>
                <p className="font-semibold lg:text-2xl text-lg lg:leading-6 leading-5 text-gray-800">Fostering Innovation</p>
                <p className="mt-2 sm:font-normal text-sm md:text-base md:leading-6 text-gray-600">
                  Empowering startups with innovative digital strategies that drive growth, engagement, and market success.
                </p>
              </div>
            </div>

            {/* Press Card */}
            <div className="flex p-4 shadow-md transition-transform transform hover:scale-105 duration-300">
              <div className="mr-6 text-blue-600">
                <FaHeadset className="text-3xl" />
              </div>
              <div>
                <p className="font-semibold lg:text-2xl text-lg lg:leading-6 leading-5 text-gray-800">Dedicated Support</p>
                <p className="mt-2 sm:font-normal text-sm md:text-base md:leading-6 text-gray-600">
                  Our customer support is unparalleled, ensuring that every client receives personalized and attentive service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionComponent;
