import React from 'react';
import { RiWhatsappLine, RiPhoneFill, RiMailLine } from 'react-icons/ri';

const WhatsappAndEmail = () => {
  const whatsappNumber = '8178225692'; // WhatsApp number
  const phoneNumbers = [
    '8178225692',
    '9525490106', 
    '8505831350', 
    '8826297238'
  ];

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/91${whatsappNumber}?text=Hello%2C%20I%20am%20interested%20in%20your%20services%20at%20Godims.`,
      '_blank'
    );
  };

  const handlePhoneClick = (number) => {
    window.location.href = `tel:+91${number}`;
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:info@godims.in';
  };

  return (
    <div className='relative'>
      <div className="fixed bottom-5 right-1 md:right-5 z-50 flex flex-col space-y-2 items-center">
        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          className="bg-green-500 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300"
          aria-label={`Contact via WhatsApp`}
        >
          <RiWhatsappLine className="text-2xl" />
        </button>

        {/* Phone Button */}
        <button
          onClick={() => handlePhoneClick(phoneNumbers[0])} // Change index for different numbers
          className="bg-blue-600 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all duration-300"
          aria-label={`Call Us ${phoneNumbers[0]}`}
        >
          <RiPhoneFill className="text-2xl" />
        </button>

        {/* Email Button */}
        <button
          onClick={handleEmailClick}
          className="bg-gray-600 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg hover:bg-gray-700 transition-all duration-300"
          aria-label="Email Us"
        >
          <RiMailLine className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default WhatsappAndEmail;
