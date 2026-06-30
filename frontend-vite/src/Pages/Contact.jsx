import React from 'react';
import ContactForm from '../Components/ContactForm';
import MapComponent from '../Components/MapComponent';

const Contact = () => {
  return (
    <div className="w-full flex flex-col items-center mt-20 sm:mt-40 justify-center">

      <div className=" py-12  w-10/12 font-archivo">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="w-full flex flex-col gap-4 ">
            <h2 className="text-3xl md:text-2xl lg:text-3xl font-bold text-blue-600">
              Get in Touch
            </h2>
            <p className="text-lg">
              We’d love to hear from you! Reach out through any of the options below, and our team will connect with you shortly.
            </p>
            <div>
              <h3 className="text-xl font-semibold">Address:</h3>
              <p>Rohini Sector 3, New Delhi</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Email:</h3>
              <p>
                <a href="mailto:info@godims.in" className="text-blue-500">
                  info@godims.in
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Phone:</h3>
              <p>
                <span
                  className="text-blue-500 cursor-pointer"
                  onClick={() => window.location.href = 'tel:+918178225692'}
                >
                  +91 81782 25692
                </span>
              </p>
              <p>
                <span
                  className="text-blue-500 cursor-pointer"
                  onClick={() => window.location.href = 'tel:+919525490106'}
                >
                  +91 95254 90106
                </span>
              </p>
              <p>
                <span
                  className="text-blue-500 cursor-pointer"
                  onClick={() => window.location.href = 'tel:+918826297238'}
                >
                  +91 88262 97238
                </span>
              </p>
            </div>
          </div>
          <ContactForm/>
        </div>
        <MapComponent/>
      </div>
    </div>
  );
};

export default Contact;
