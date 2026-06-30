import React from 'react';
import img1 from '../assets/Images/logo1.png'
import img2 from '../assets/Images/logo2.png'
import img3 from '../assets/Images/logo4.png'
const PartnersComponent = () => {
  const partners = [
    {
      name: 'BESH',
      description: 'Fashion forward, eco-conscious clothing brand blending style with sustainable practices for everyday wear.',
      logo: img1,
    },
    {
      name: 'KANTHASTH',
      description: 'Kanthasth Music Productions: Crafting soulful melodies and rhythms to captivate hearts and inspire the world.',
      logo: img2,
    },
    {
      name: 'FIXIFIZE',
      description: 'Innovating digital solutions, crafting brand identities, and delivering captivating content for businesses worldwide.',
      logo: img3,
    },
  ];

  return (
    <div className="kuchni py-12 px-7 sm:px-6 lg:px-12" style={{ fontFamily: "'Archivo', sans-serif" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Partners</h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Collaborating with industry leaders and innovators to enhance our services.
          </p>
        </div>
        <div className="pihck mt-12 max-w-4xl mx-auto grid gap-12 lg:grid-cols-3 lg:max-w-none text-center">
          {partners.map((partner, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="rounded-full border shadow-sm bg-white text-white h-16 w-16 flex items-center justify-center">
                <img src={partner.logo} alt={partner.name} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mt-4">{partner.name}</h3>
              <p className="mt-2 text-base text-gray-500">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersComponent;
