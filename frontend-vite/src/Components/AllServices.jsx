// import { Link } from 'react-router-dom';
import ServiceCard from './Crad';
// Update imports to reference the public folder
const img1 = 'https://res.cloudinary.com/dr0cgvrva/image/upload/v1756051108/Growth_1_gqkzzk.gif';
const img2 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756051126/Growth_2_fkwmuj.gif`;
const img3 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756051519/Growth_3_b2yaxd.gif`; 
const img4 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756097016/Growth_10_rx1brd.gif`;
const img5 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756051835/final_thvjso.gif`;
const img6 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756052354/Growth_7_fydk0w.gif`;
const img7 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756053157/Growth_9_vpjqr8.gif`;
const img8 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1756052609/Growth_8_ezn1bz.gif`;
const img9 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1780150386/1_yie5uh.gif`;
const img10 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1780150381/2_dxvqqu.gif`;
const img11 = `https://res.cloudinary.com/dr0cgvrva/image/upload/v1780150379/3_zbpydc.gif`;
const AllServices = () => {
  return (
    <div className='w-full flex justify-center relative items-center flex-col py-10'>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#111827" fillOpacity="1" d="M0,192L1440,64L1440,320L0,320Z"></path ></svg>

    <img src="https://res.cloudinary.com/dr0cgvrva/image/upload/v1756098983/Growth_6_dcpebn.png" className='absolute top-20 right-5 md:top-[12rem] md:right-12 w-1/4 float' alt='graphic' />

    <img src="https://res.cloudinary.com/dr0cgvrva/image/upload/v1756098983/Growth_6_dcpebn.png" className='absolute bottom-20 left-10  md:bottom-[15rem] md:left-12 w-1/6 float' alt='graphic' />

    <div className='w-full -mt-1 bg-gray-900 flex justify-center  items-center flex-col'>

      <div className="flex w-10/12 items-center flex-col  md:flex-col justify-center mt-10 px-6 lg:px-10 py-3 font-archivo">
        <div className="text-center max-w-2xl">
          <h2 className="text-xl md:text-2xl text-gray-600 font-semibold mb-2 md:mb-4">OUR SERVICES</h2>
          <h1 className="text-xl text-white md:text-4xl d:text-4xl font-bold mb-2 md:mb-4">
            Comprehensive <span className="bg-gradient-to-br font-bold from-green-500 to-purple-500 text-transparent bg-clip-text">Business Solutions</span> Tailored For You
          </h1>
          <p className="text-l text-sm md:text-xl mb-4 text-gray-500">
            We provide a wide range of business services, meticulously crafted to boost efficiency, foster growth, and deliver outstanding outcomes for your organization.
          </p>
        </div>

        <div className="services w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-3 mb-10">
          {[
              { img: img1, title: 'Web Development', desc: 'Building modern, responsive websites with custom designs, secure hosting, and domain management.' },

              { img: img2, title: 'UI/UX Design', desc: 'Designing intuitive interfaces for seamless user experiences and improved engagement.' },

              { img: img3, title: 'App Development', desc: 'Creating mobile apps tailored to your business for smooth cross-platform performance.' },

              { img: img4, title: 'Hosting Services', desc: 'Reliable hosting with high uptime, strong security, scalable options, and dependable long-term performance.' },

              { img: img5, title: 'WordPress Websites', desc: 'Custom WordPress, Wix, and Shopify sites that reflect your brand identity.' },

              { img: img6, title: 'Social Media Management', desc: 'Optimizing content and layout to boost online presence and organic traffic.' },

              { img: img7, title: 'Logo Designing', desc: 'Crafting unique logos and graphics to strengthen brand identity.' },

              { img: img8, title: 'Video Editing', desc: 'Creating engaging videos with smooth transitions and compelling visuals.' },

              { img: img9, title: 'AI Chatbots', desc: 'Building intelligent AI chatbots for customer support, lead generation, and automation.' },

              { img: img10, title: 'Calling Agents', desc: 'AI-powered calling agents for automated customer interactions, appointment booking, and support.' },

              { img: img11, title: 'SEO Services', desc: 'Improving search rankings and visibility through optimized strategies and technical enhancements.' },
            ].map((service, index) => (
                <ServiceCard key={index} {...service} />
          ))}
        </div> 
      </div>
    </div>
    
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#111827" fillOpacity="1" d="M0,192L1440,288L1440,0L0,0Z"></path></svg>
    </div>
  );
};

export default AllServices;
