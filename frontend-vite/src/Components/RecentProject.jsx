import { Link } from 'react-router-dom';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { useRef } from "react";

// Use process.env.PUBLIC_URL to construct image paths

const projects = [
  
  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780153109/Screenshot_from_2026-05-30_20-28-14_uunrdy.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201964/Screencast_from_2026-05-31_09-57-57_fmdjp0.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780153197/project_2_biokfi.png",
    name: "Beauty Essence",
    link: "https://beautyessence.net.in/",
    featured: true  
  },
  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780152911/project_2_putfzs.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201973/Screencast_from_2026-05-31_09-55-39_pysiga.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780153451/project_1_aglts5.svg",
    name: "Hackshastra",
    link: "https://www.hackshastra.in/",
    featured: true
  },
  
  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780202819/Screenshot_from_2026-05-31_10-16-37_y4fzvc.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201969/Screencast_from_2026-05-31_09-59-11_m6ntyk.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060983/plogo_mgqjxl.png",
    name: "Zappy Herbal",
    link: "https://zappyherbal.com/",
    featured: true
  },
  
  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780153003/Screenshot_from_2026-05-30_20-26-02_i7xcay.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201960/Screencast_from_2026-05-31_09-56-33_uhzqi2.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780154746/sp_xdvdkh.png",
    name: "SkillPeaks",
    link: "https://skillpeaks.online/",
    featured: false
  },

  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060981/p1_gpm8q1.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201963/Screencast_from_2026-05-31_09-58-42_oc45h8.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060978/new_logo_BA_guytva.avif",
    name: "Butterfly Ayurveda",
    link: "https://butterflyayurveda.com/",
    featured: false
  },

  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780202888/Screenshot_from_2026-05-31_10-17-51_ohykwl.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201965/Screencast_from_2026-05-31_09-59-50_fsi6et.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780155460/Screenshot_from_2026-05-30_21-07-14_mt0mo5.png",
    name: "Movinair Shoes",
    link: "https://movinairshoes.com/",
    featured: false
  },
  
  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060982/p4_upboe4.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201963/Screencast_from_2026-05-31_10-00-31_zty2vx.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1757060988/plogo2_ceogrx.svg",
    name: "Karendidion",
    link: "https://karendidion.com/",
    featured: false
  },
  
  {
    imgSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780152772/project_1_yc2ure.png",
    videoSrc: "https://res.cloudinary.com/dr0cgvrva/video/upload/v1780201959/Screencast_from_2026-05-31_09-54-07_fnfkdz.mp4",
    logoSrc: "https://res.cloudinary.com/dr0cgvrva/image/upload/v1780155149/Screenshot_from_2026-05-30_21-01-53_f4bx8d.png",
    name: "Futurez AI",
    link: "https://futurezai.com/",
    featured: false
  },
  // New Projects
  
  
];




const ProjectCard = ({
  imgSrc,
  videoSrc,
  logoSrc,
  name,
  link,
  featured
}) => {
  
  const videoRef = useRef(null);

  const handleEnter = () => {
    if (videoRef.current) videoRef.current.play();
  };

  const handleLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (

    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="
      group
      relative
      w-full
      max-w-[520px]
      overflow-hidden
      rounded-2xl
      border border-white/10
      bg-slate-950/60
      backdrop-blur-xl
      shadow-2xl
      transition-all
      duration-500
      hover:-translate-y-3
      hover:shadow-cyan-500/20
      block
    "
    >

      {/* Glow */}

      <div className="
      absolute inset-0
      opacity-0
      group-hover:opacity-100
      transition
      duration-500
      bg-gradient-to-r
      from-cyan-500/10
      via-blue-500/10
      to-purple-500/10
      blur-xl
      " />

      {/* Browser Bar */}

      {/* <div className="
      relative z-20
      flex items-center gap-2
      px-4 py-3
      border-b border-white/10
      bg-black/40
      ">

        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>

      </div> */}

      {/* Website Preview */}

      <div className="
      relative
      aspect-video
      overflow-hidden
      bg-black
      ">
        {featured && (
          <div
            className="
            absolute
            top-4
            right-4
            z-30
            overflow-hidden
            rounded-full
            px-4
            py-1.5
            text-xs
            font-semibold
            text-white
            bg-gradient-to-r
            from-cyan-500
            via-blue-600
            to-indigo-600
            border border-white/20
            shadow-lg shadow-cyan-500/30
            backdrop-blur-md
            animate-pulse
            "
          >

            {/* Shine Effect */}
            <span
              className="
              absolute
              inset-0
              -translate-x-full
              bg-gradient-to-r
              from-transparent
              via-white/40
              to-transparent
              animate-[shine_2.5s_linear_infinite]
              "
            />

            <span className="relative flex items-center gap-1">
              ✦ Featured
            </span>

          </div>
        )}
        {/* Image Preview */}

        <img
          src={imgSrc}
          alt={name}
          className="
          absolute inset-0
          w-full h-full
          object-cover
          transition-all
          duration-700
          group-hover:scale-105
          group-hover:opacity-0
        "
        />

        {/* Video Preview */}

        {videoSrc && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            className="
            absolute inset-0
            w-full h-full
            object-cover
            opacity-0
            group-hover:opacity-100
            transition-all
            duration-700
          "
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Dark Gradient */}

        <div className="
        absolute inset-0
        bg-gradient-to-t
        from-black/60
        to-transparent
        " />

      </div>

      {/* Footer */}

      <div className="
      px-4 py-2
      flex items-center justify-between
      border-t border-white/10
      ">

        <div className="flex items-center gap-3">

          <img
            src={logoSrc}
            alt={name}
            className="
            w-11 h-11
            rounded-full
            border border-white/20
            object-cover
            transition
            duration-500
            group-hover:rotate-12
            "
          />

          <div>

            <h3 className="
            text-white
            font-semibold
            
            transition
            ">
              {name}
            </h3>

          </div>

        </div>

        <FaExternalLinkAlt
          className="
          text-gray-400
          transition
          group-hover:text-cyan-400
          group-hover:translate-x-1
          "
        />

      </div>

    </a>

  );
};



const RecentProject = () => {
  return (
    <section className="w-full flex justify-center py-32">

      <div className="w-11/12 max-w-7xl">

        {/* Heading */}

        <div className="text-center mb-20">

          <h2 className="text-4xl sm:text-6xl font-extrabold">
            Recent{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-500 text-lg">
            We build scalable digital products, immersive experiences,
            AI solutions, and business platforms that drive growth.
          </p>

        </div>

        {/* Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}

        </div>

      </div>
      
    </section>
  );
};

export default RecentProject;




