import { MdOutlineArrowOutward } from 'react-icons/md';
import { Link } from 'react-router-dom';
const ServicesSection = () => {
  const whatsappNumber = '9525490106'
  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/91${whatsappNumber}?text=Hello%2C%20I%20am%20interested%20in%20your%20services%20at%20Godims.`,
      '_blank'
    );
  };

  return (
    <div className='w-full my-20 sm:my-48 flex justify-center items-center'>

      <section className="w-10/12  font-Poppins">
        <div className="flex flex-col md:flex-row gap-20 md:gap-0">
          <div className="w-full  mt-0 md:-mt-6 lg:mt-0">
            <h3 className="mt-8 text-lg md:text-2xl font-semibold text-gray-700" id="services">Our Expertise</h3>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-3 lg:mt-4">
              Delivering <br /> <span className="text-blue-700">Innovative</span> Solutions
            </h1>
            <p className="mt-3 md:mt-2 lg:mt-4 text-sm sm:text-lg md:text-lg lg:text-lg">
              At Godims, we specialize in providing cutting-edge solutions designed to enhance your business operations. Our dedicated team utilizes the latest technologies and industry insights to ensure your success in a competitive marketplace.
            </p>
            <div className="mt-5 md:mt-3 lg:mt-5 flex items-center flex-col gap-5 md:flex-row md:gap-5">
              <div className="w-full md:w-auto">
                <div className="relative inline-block gap-1 transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-opacity-90 duration-300">
                  <button
                    onClick={handleWhatsAppClick}
                    className="flex flex-row items-center justify-center text-lg gap-3 font-medium bg-blue-600 px-8 py-3 rounded-full shadow-lg transition duration-300 ease-in-out"
                  >
                    <h1 className="text-white font-semibold">Let's begin &nbsp;</h1>
                    <MdOutlineArrowOutward className="text-white z-10 transform scale-125" />
                  </button>
                  <span className="w-10 h-16 bg-green-500 absolute -top-[5px] right-5 transform -skew-x-12 rounded-sm shadow-md"></span>
                </div>
              </div>
              <Link to="/about" className="w-full md:w-auto">
                <button className="border-2 border-blue-600 text-blue-600 rounded-xl px-4 py-2 transition duration-300 ease-in-out hover:bg-blue-600 hover:text-white hover:shadow-lg">
                  Know more
                </button>
              </Link>
            </div>
          </div>
          <img 
            src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1757055568/Growth_1_mwqr2t.gif' // Use the constructed image path
            alt="Service Illustration" 
            className="w-full     " 
          />
        </div>
      </section>
    </div>
  );
};

export default ServicesSection;
