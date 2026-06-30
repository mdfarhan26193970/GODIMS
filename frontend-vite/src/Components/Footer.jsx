import React from 'react';
import { RiLinkedinBoxFill, RiInstagramFill } from 'react-icons/ri';
import { RiSendPlaneFill } from 'react-icons/ri';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Footer = ({ parentRef }) => {
    const handleImageClick = () => {
        if (parentRef?.current) {
            parentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const navigate = useNavigate();
    const TOC = ()=>{
        navigate("/termsOfService");
    }
    const home = ()=>{
        navigate("/");
    }
    return (
        <div className='mb-0 overflow-hidden w-full'>
            <div>

                
                <div className="bg-gray-900 flex flex-col justify-center items-center w-screen relative font-inter text-white">
                    <div className="w-10/12 px-4 sm:px-8 py-10">
                        <div className="border-b border-gray-700 pb-6">
                            <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="flex items-start">
                                    <i className="fas fa-map-marker-alt text-orange-500 text-2xl mr-2"></i>
                                    <div>
                                        <h4 className="text-lg font-semibold">Address</h4>
                                        <p className="text-gray-300">Rohini Sector 3, New Delhi</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <i className="fas fa-phone text-orange-500 text-2xl mr-2"></i>
                                    <div>
                                        <h4 className="text-lg font-semibold">Phone</h4>
                                        <p className="text-gray-300">+91 81782 25692, +91 95254 90106, +91 8826297238</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <i className="far fa-envelope-open text-orange-500 text-2xl mr-2"></i>
                                    <div>
                                        <h4 className="text-lg font-semibold">Email</h4>
                                        <p className="text-gray-300">contact@godims.in</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <h3 className="text-2xl font-semibold mb-4">About Us</h3>
                            <p className="text-gray-300 mb-4">
                                Crafting ultimate websites and graphic designs for businesses and startups. Proudly served 117+ satisfied clients.
                                Follow us on our exciting startup journey.
                            </p>
                            <button onClick={handleImageClick} className=" cursor-pointer mb-4 w-full md:w-auto">
                                <img src='https://res.cloudinary.com/dr0cgvrva/image/upload/v1753601169/logo_nixme6.png' className="img-fluid h-20 w-80 mx-auto" alt="Godims"  />
                            </button>
                                <div className="flex justify-center space-x-4 text-3xl items-center mt-4">
                                    <Link to="https://www.linkedin.com/company/godims/Z">
                                        <RiLinkedinBoxFill className="hover:text-blue-600 cursor-pointer" />
                                    </Link>
                                    <Link to="https://www.instagram.com/godims.in/profilecard/?igsh=MWMxeHR2ZnB2NHAxdw==">
                                        <RiInstagramFill className="hover:text-blue-600 cursor-pointer" />
                                    </Link>
                                </div>

                        </div>
                                <div className="mt-10">
                                    <h3 className="text-2xl font-semibold mb-4">Subscribe</h3>
                                    <p className="text-gray-300 mb-4">Don’t miss out on our latest updates, kindly fill the form below.</p>
                                    <div className="flex">
                                        <input type="text" placeholder="Email Address" className="w-full bg-gray-800 text-white p-3 rounded-l-md" />
                                        <button className="bg-blue-600 text-white p-3 rounded-r-md flex items-center">
                                            <RiSendPlaneFill className="text-2xl" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            </div>
                            <div className="bg-gray-800 w-full flex justify-center px-4 sm:px-8 py-4">
                                <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center gap-3">

                                    {/* Copyright */}
                                    <p className="text-gray-400 text-center md:text-left text-sm">
                                    Copyright &copy; 2026, All Rights Reserved{" "}
                                    <span
                                        onClick={handleImageClick}
                                        className="text-blue-600 cursor-pointer hover:underline"
                                    >
                                        Godims
                                    </span>
                                    </p>

                                    {/* Links */}
                                    <div className="flex items-center justify-center gap-4 text-sm whitespace-nowrap">
                                    <div
                                        onClick={home}
                                        className="text-gray-400 cursor-pointer hover:text-blue-600 transition"
                                    >
                                        Home
                                    </div>

                                    <div
                                        onClick={TOC}
                                        className="text-gray-400 cursor-pointer hover:text-blue-600 transition"
                                    >
                                        Terms of Conditions
                                    </div>

                                    <div
                                        onClick={handleImageClick}
                                        className="text-gray-400 cursor-pointer hover:text-blue-600 transition"
                                    >
                                        Contact
                                    </div>
                                    </div>

                                </div>
                                </div>
            </div>
        </div>
    );
};

export default Footer;
