import React from 'react';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { MdOutlineArrowOutward } from "react-icons/md";
const projects = [
  { 
    imgSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060981/p1_gpm8q1.png`, 
    logoSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060978/new_logo_BA_guytva.avif`, 
    name: 'Butterfly Ayurveda', 
    link: 'https://butterflyayurveda.com/', 
    description: 'Butterfly Ayurveda offers a niche range of wellness products that include 100% natural Ayurvedic teas, herbal infusions, Ayurveda-inspired cookies and cakes, Ayurvedic medicines, and herbal supplements.' 
  },
  { 
    imgSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060981/p2_icswkm.png`, 
    logoSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060983/plogo_mgqjxl.png`, 
    name: 'Zappy Herbal', 
    link: 'https://zappyherbal.com/', 
    description: 'At Zappy Herbal, we believe in offering you a quality of life. Simply because we know that to cope with the frenzied pace of today’s life, you always strive to keep fit and healthy.' 
  },
  { 
    imgSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060983/p3_gamu77.png`, 
    logoSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060986/plogo1_hoqrds.png`, 
    name: 'Movinair Shoes', 
    link: 'https://movinairshoes.com/', 
    description: 'Movin Air is a premium brand that offers world-class quality, high-value products, and unforgettable customer experiences. We work to become our customers’ style partner in their success journey, offering snug, comfortable, and trendy shoes to youth and working professionals.' 
  },
  { 
    imgSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060982/p4_upboe4.png`, 
    logoSrc: `https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060988/plogo2_ceogrx.svg`, 
    name: 'Karen Didion', 
    link: 'https://karendidion.com/', 
    description: 'Karen Didion is an artist specializing in “capturing your memories” with designs focused on the holiday seasons for over 20 years. What humbly began as an artistic pastime of a registered nurse soon had the makings for an aspiring business enterprise.' 
  },
];

const ProjectCard = ({ imgSrc, logoSrc, name, link, description, isReversed }) => (
  <div className={`flex flex-col sm:flex-row ${isReversed ? 'sm:flex-row-reverse' : ''} bg-white rounded-lg shadow-lg overflow-hidden p-6 gap-6 transition-transform transform hover:scale-[1.01] duration-300 ease-in-out`}>
    <div className="w-full sm:w-1/2 aspect-square relative overflow-hidden rounded-lg">
      <img src={imgSrc} alt={name} className="absolute inset-0 w-full h-full object-contain" />
    </div>
    <div className="w-full sm:w-1/2 p-4 flex flex-col justify-center text-center sm:text-left">
      <div className="flex items-center justify-center sm:justify-start mb-4">
        <img src={logoSrc} alt={`${name} Logo`} className="w-16 h-16 rounded-full shadow-lg mr-4" />
        <span className="font-semibold text-xl md:text-2xl text-gray-800">{name}</span>
      </div>
      <p className="text-gray-600 text-left mb-4 text-sm md:text-lg ">{description}</p>
      <Link to={link} target="_blank" className="flex justify-center items-center text-blue-600 hover:text-blue-800 transition-colors duration-200">
        <span className="mr-1">View Project</span>
        <FaExternalLinkAlt className="text-lg" />
      </Link>
    </div>
  </div>
);


const DetailedProjects = () => (
  <div className='w-full flex justify-center items-center my-20 sm:my-40'>

    <div className="w-10/12">
      <div className="mx-auto w-full flex flex-col sm:flex-row items-center text-center sm:text-left">
        <div className="sm:flex-1">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Our Recent <span className="text-blue-700">Projects</span>
          </h2>
          <p className="mt-3  text-base sm:text-lg text-gray-500">
            Explore our recent projects showcasing innovative web applications and custom solutions. We strive to deliver quality products tailored to meet the unique needs of our clients, ensuring that each project reflects our commitment to excellence and customer satisfaction.
          </p>
          <div className="mt-6 flex flex-col items-center sm:items-start">
            <Link
              to="/service"
              className="relative inline-flex items-center gap-3 text-base sm:text-lg font-medium bg-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-2 sm:py-3 rounded-full shadow-lg transition duration-300 transform hover:scale-105 hover:shadow-2xl hover:bg-opacity-90"
            >
              <span className="text-white font-semibold">Try Now &nbsp;</span>
              <MdOutlineArrowOutward className="text-white z-10 transform scale-125" />
              <span className="w-8 h-12 sm:h-16 sm:right-5 sm:w-10 sm:-top-[5px] bg-green-500 absolute -top-[3px] right-4 transform -skew-x-12 rounded-sm shadow-md"></span>
            </Link>
          </div>
        </div>
        <img src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1757059581/Growth_5_nqgmmw.gif' alt="project" className="mt-8 rounded-lg  w-full sm:w-[45%]" />
      </div>

      <div className="flex flex-col gap-10 mt-16">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            imgSrc={project.imgSrc}
            logoSrc={project.logoSrc}
            name={project.name}
            link={project.link}
            description={project.description}
            isReversed={index % 2 !== 0} // Alternate the order for each project
          />
        ))}
      </div>
    </div>
  </div>
);

export default DetailedProjects;
