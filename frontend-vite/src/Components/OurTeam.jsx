import React from 'react';
import { FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import MemberCard from './memberCard';
const OurTeam = () => {
  
const teamMembers = [
  {
    name: "Dhruv Sharma",
    role: "Founder & Android Developer",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1770737683/Untitled_design_9_hpjqnd.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/dhruv-sharma-020375267/",
      twitter: "https://x.com/_DhruvKaushik?t=d80DuQUOY22dIZgCMuCbyg&s=08",
      instagram: "https://www.instagram.com/_dhruvkaushik/",
      github: "https://github.com/dhruvsh-dev/"
    }
  },
  {
    name: "Md Imran",
    role: "Founder & AI/ML Engineer",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1770738658/Untitled_design_7_lnlcjc.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/md-imran-48a443292/",
      twitter: "https://x.com/dkpython?t=_fcbrO7vTKPK1LviNnL5hw&s=08",
      instagram: "https://www.instagram.com/mdimran.py/",
      github: "https://github.com/dkpython7"
    }
  },
  {
    name: "Manish Singh",
    role: "Co-Founder & Software Developer",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1770863481/Untitled_design_12_m7fom1.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/manish-singh-96a2bb273/",
      twitter: "https://x.com/MANISHS103",
      instagram: "https://www.instagram.com/manish_singh9899/",
      github: "https://github.com/Dot-Name"
    }
  },
  {
    name: "Sharad Thakur",
    role: "Technical Lead Developer",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1770864087/Untitled_design_15_fhvwpk.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/sharad-thakur-9435b7297/",
      twitter: "https://x.com/JackThakur91643?t=Bm2XEwAvme1Oir0m6Dc27g&s=08",
      instagram: "https://www.instagram.com/techtribe99/",
      github: "https://github.com/sharad-tech"
    }
  },
  {
    name: "Ashutosh Kumar",
    role: "CTO",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1770863337/Untitled_design_10_vji4ms.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/ashutosh-kumar-b4b370272",
      twitter: "https://x.com/AshutoshKu47941",
      instagram: "https://www.instagram.com/_.ashu__2003._",
      github: "https://github.com/Ashutosh971-ctrl"
    }
  },
  {
    name: "Rohit Jha",
    role: "MERN Stack Developer",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1770864656/Untitled_design_18_ja9lbk.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/rohit-jha2004",
      twitter: "https://x.com/ImRo2004",
      instagram: "https://www.instagram.com",
      github: "https://github.com/rohjha2014"
    }
  },
  {
    name: "Sumit Rathore",
    role: "SDE",
    img: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780151068/Untitled_design_1_l1sd1i.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/sumit-rathore-48b2a9278/",
      twitter: "#",
      instagram: "https://www.instagram.com/sumitinnovate?igsh=MXh2azR5ZXh0Y3psNw==",
      github: "https://github.com/Sumitrathore10"
    }
  }
];


  return (
    <div className='w-full flex justify-center relative items-center flex-col my-14 md:my-48'>

      <div className="w-10/12 mb-10 px-6 mt-10 relative lg:px-10 py-10 font-inter bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-700 rounded-lg md:rounded-3xl shadow-xl rotate-[0.01deg] drop-shadow-md md:drop-shadow-none md:rotate-[1deg] transition-all duration-300 ease-in-out ">
        <div className='absolute top-16 md:top-5 left-1 md:left-5 float'>
          <img 
            src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1756639980/Growth_zqw8qw.png'
            alt='graphic' className='w-32 md:w-64 rotate-90'
          />
      </div>
      <div className='absolute -top-16 md:-top-36 left-1 md:left-5 '>
          <img 
            src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1756641708/Growth_1_qbofuz.png'
            alt='graphic' className='w-20 md:w-48 rotate-[-1deg]'
          />
      </div>
        <h3 className="mt-8 text-xl md:text-4xl  font-extrabold text-white text-center" id="team">Meet Our Team</h3>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <>
            <div className='w-fit md:w-[60rem] flex justify-center items-center'>
              <h1 className="text-2xl md:text-5xl text-center font-extrabold mt-5 w-full md:w-1/2 lg:w-2/3 text-yellow-300 z-10">
                The Visionaries Behind 
                <span className="text-white uppercase"> Godims</span>
              </h1>
            </div>
          </>
          <p className="w-full md:w-4/3 lg:w-1/2 mt-4 text-gray-200 text-sm md:text-lg">
            Our dedicated team of professionals combines expertise in web and mobile development, AI, and UI/UX to bring your ideas to life.
            Meet the talents shaping tomorrow’s innovations today.
          </p>
        </div>
      {/* <>
        <div className='text-xl md:text-2xl font-bold text-white text-center mt-8 md:mt-8'>
          Our <span className='bg-gradient-to-br font-bold  from-gray-100 via-blue-500 to-cyan-200 text-transparent bg-clip-text'>Core Members</span>
        </div>
      </>   */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-10 mt-8 md:mt-14">
          {teamMembers.map((member, index) => (
            <MemberCard key={index}  className="m-4">
              <div className="flex flex-col items-center justify-between h-full p-6 text-white">
                <div>
                  <img src={member.img} alt={member.name} className=" mb-4  " />
                </div>
                <div>
                  <h3 className="text-xl text-center font-semibold">{member.name}</h3>
                  <p className="text-sm text-center opacity-90">{member.role}</p>
                </div>
                <>
                  <ul className="flex justify-center gap-4 mt-3">
                    <li>
                      <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-2xl text-teal-500 hover:text-teal-400 transition-colors duration-200">
                        <FaXTwitter />
                      </a>
                    </li>
                    <li>
                      <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-2xl text-blue-500 hover:text-blue-400 transition-colors duration-200">
                        <FaLinkedin />
                      </a>
                    </li>
                    <li>
                      <a href={member.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-2xl text-gray-400 hover:text-gray-300 transition-colors duration-200">
                        <FaGithub />
                      </a>
                    </li>
                    <li>
                      <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-2xl text-pink-500 hover:text-pink-400 transition-colors duration-200">
                        <FaInstagram />
                      </a>
                    </li>
                  </ul>
                </>
              </div>
            </MemberCard>
          ))}
        </div>

        <div className='text-xl md:text-2xl font-bold text-white text-center mt-8'>
          
          
        </div>
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {teamMembers.map((member, index) => (
            <div key={index} className="relative bg-gradient-to-br from-gray-900 to-gray-700 shadow-lg overflow-hidden rounded-3xl hover:scale-105 transition-transform duration-300">
              <div className="relative h-64 bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center rounded-t-3xl">
                <img 
                  src={member.img} 
                  alt={`${member.name} profile`} 
                  className="h-40 w-40 md:h-48 md:w-48 object-cover rounded-full shadow-2xl border-4 border-white transform hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h1 className="text-xl font-bold text-yellow-300">{member.name}</h1>
                <h3 className="text-sm text-gray-300 mt-1 mb-4">{member.role}</h3>
                <ul className="flex justify-center gap-4 mt-3">
                  <li>
                    <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-2xl text-teal-500 hover:text-teal-400 transition-colors duration-200">
                      <FaXTwitter />
                    </a>
                  </li>
                  <li>
                    <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-2xl text-blue-500 hover:text-blue-400 transition-colors duration-200">
                      <FaLinkedin />
                    </a>
                  </li>
                  <li>
                    <a href={member.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-2xl text-gray-400 hover:text-gray-300 transition-colors duration-200">
                      <FaGithub />
                    </a>
                  </li>
                  <li>
                    <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-2xl text-pink-500 hover:text-pink-400 transition-colors duration-200">
                      <FaInstagram />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default OurTeam;
