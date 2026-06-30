import React from 'react';
import { Link } from 'react-router-dom';
import { FaLock, FaEnvelope, FaNetworkWired, FaShieldAlt, FaHeadset } from 'react-icons/fa';

// Assuming you have images for the plans, import them
// import essentialImg from `${process.env.PUBLIC_URL}/assets/images/essential.png`; // Adjust the path accordingly
// import professionalImg from `${process.env.PUBLIC_URL}/assets/images/professional.png`; // Adjust the path accordingly
// import enterpriseImg from `${process.env.PUBLIC_URL}/assets/images/enterprise.png`; // Adjust the path accordingly

const Plans = () => {
  const plans = [
    {
      title: "Essential",
      description: "Designed for personal projects and emerging businesses.",
      price: "₹999",
      // image: essentialImg,
      features: [
        { text: "5 GB Secure Storage", icon: <FaLock className="w-5 h-5 text-green-500" /> },
        { text: "4 Professional Business Emails", icon: <FaEnvelope className="w-5 h-5 text-green-500" /> },
        { text: "50 GB Monthly Bandwidth", icon: <FaNetworkWired className="w-5 h-5 text-green-500" /> },
        { text: "SSL Certificate Included", icon: <FaShieldAlt className="w-5 h-5 text-green-500" /> },
        { text: "Standard Customer Support", icon: <FaHeadset className="w-5 h-5 text-green-500" /> },
      ],
    },
    {
      title: "Professional",
      description: "Optimal for scaling businesses and robust websites.",
      price: "₹1499",
      // image: professionalImg,
      features: [
        { text: "15 GB Secure Storage", icon: <FaLock className="w-5 h-5 text-green-500" /> },
        { text: "25 Professional Business Emails", icon: <FaEnvelope className="w-5 h-5 text-green-500" /> },
        { text: "200 GB Monthly Bandwidth", icon: <FaNetworkWired className="w-5 h-5 text-green-500" /> },
        { text: "SSL Certificate Included", icon: <FaShieldAlt className="w-5 h-5 text-green-500" /> },
        { text: "Priority Customer Support", icon: <FaHeadset className="w-5 h-5 text-green-500" /> },
      ],
      popular: true,
    },
    {
      title: "Enterprise",
      description: "Engineered for high-demand businesses with premium needs.",
      price: "₹2200",
      // image: enterpriseImg,
      features: [
        { text: "25 GB Secure Storage", icon: <FaLock className="w-5 h-5 text-green-500" /> },
        { text: "40 Professional Business Emails", icon: <FaEnvelope className="w-5 h-5 text-green-500" /> },
        { text: "Unlimited Bandwidth", icon: <FaNetworkWired className="w-5 h-5 text-green-500" /> },
        { text: "Dedicated SSL Certificate", icon: <FaShieldAlt className="w-5 h-5 text-green-500" /> },
        { text: "24/7 Priority Support", icon: <FaHeadset className="w-5 h-5 text-green-500" /> },
      ],
    },
  ];

  return (
    <div className='w-full my-40 flex justify-center items-center'>

      <div className="w-10/12 mx-auto text-center mb-12 px-4 sm:px-6 lg:px-0">
        <h1 className=" mb-6 text-xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
          Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Premium Web Hosting</span> Plans
        </h1>

        <p className="max-w-2xl mx-auto mb-8 font-light text-gray-400 text-sm sm:text-base lg:text-lg">
          Discover tailored web hosting solutions for sustained growth and online success.
        </p>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`flex flex-col p-8 max-w-lg mx-auto text-center text-gray-900 bg-white rounded-2xl border border-gray-200 shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-xl ${plan.popular ? "relative scale-105" : ""}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 bg-blue-500 text-white px-3 py-1 rounded-tr-lg rounded-bl-lg text-xs font-semibold">
                  Popular Choice
                </div>
              )}
              {/* <img src={plan.image} alt={plan.title} className="w-full h-32 object-cover rounded-lg mb-4" /> */}
              <h3 className="mb-4 text-xl sm:text-2xl font-semibold">{plan.title}</h3>
              <p className="font-light text-gray-500 text-sm sm:text-base">{plan.description}</p>
              <div className="flex justify-center items-baseline my-6">
                <span className="mr-2 text-4xl sm:text-5xl font-extrabold">{plan.price}</span>
                <span className="text-gray-500">/year</span>
              </div>
              <ul className="mb-8 space-y-4 text-left text-sm sm:text-base">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    {feature.icon}
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>
              <Link to="/service" className="w-full">
                <button className="w-full border-2 border-blue-600 text-blue-600 rounded-xl px-4 py-2 transition duration-300 ease-in-out hover:bg-blue-600 hover:text-white hover:shadow-lg">
                  Get Started
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Plans;
