import React from 'react';

const MapComponent = () => {
  return (
    <div className='flex flex-col md:flex-row gap-10'>

      <div className='my-20' style={{ fontFamily: "'Archivo', sans-serif" }}>
        <h3 className="text-3xl text-blue-600 md:text-2xl font-bold mb-4">Visit Us at Our Location</h3>
        <p className="text-sm md:text-lg mb-4">We're located in the heart of New Delhi, at Rohini Sector 3. Find us easily using the map below:</p>
        <div className="h-64 w-full rounded-lg shadow-md overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src="https://www.google.com/maps?q=Rohini+Sector+3,+New+Delhi&output=embed"
            title="Location Map"
          ></iframe>
        </div>
      </div>

      <div className='w-1/2 flex justify-center items-center '>
        <img src="https://res.cloudinary.com/dr0cgvrva/image/upload/v1757058359/Growth_4_xzopvv.gif" alt="Placeholder" className="w-full max-w-[35rem] rounded-lg hidden md:block" />
      </div>
    </div>
  );
};

export default MapComponent;
