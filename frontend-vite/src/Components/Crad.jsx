import React from "react";
const Card = ({ img, title, desc }) => {
  const whatsappNumber = "8178225692";

  const handleWhatsAppClick = () => {
    const message = `Hello, I am interested in ${title} service at Godims.`;

    window.open(
      `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="container">
      <div className="box">
        <img
          src={img}
          alt={title}
          className="w-full h-36 sm:h-60 rounded-md mb-4"
        />

        <h3 className="text-lg md:text-2xl my-1 md:my-3 font-semibold text-center md:text-start">
          {title}
        </h3>

        <p className="text-gray-300 md:text-start text-sm md:text-lg text-center">
          {desc}
        </p>

        <button
          onClick={handleWhatsAppClick}
          className="text-blue-400 hover:text-blue-100 font-semibold transition-all text-center sm:text-start duration-150 ease-in-out my-1 sm:my-3 text-sm sm:text-xl"
        >
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Card;
