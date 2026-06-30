import React from 'react';
import ContactForm from './ContactForm';
import img from '../assets/Images/fa1267_8d5e4df280eb42f496d1c6544a8eee8b~mv2.gif';
const GetInTouch = () => {
  return (
    <div className="px-2 mb-4 lg:px-10 ml-0 md:ml-10 font-inter " >
        <div className=" flex flex-col md:flex-row justify-between items-center gap-3">
            <ContactForm/>
            <img src={img} alt="img for form"
                    className="mt-16 hidden md:inline-block w-full md:w-1/2 lg:w-3/6 mr-0 md:mr-4 lg:mr-16 ml-0 md:ml-5"></img>
        </div>
    </div>
  );
};

export default GetInTouch;