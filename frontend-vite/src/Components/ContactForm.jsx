import React, { useState } from 'react';
import axiosInstance from '../axios';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccessMessage("");

  if (!formData.name || !formData.email || !formData.message) {
    setError("All fields are required.");
    return;
  }

  setIsSubmitting(true);

  try {
    const response = await axiosInstance.post("/api/contact", formData);

    setSuccessMessage("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });

  } catch (error) {
    setError(
      error.response?.data?.message || "Failed to send message"
    );
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="w-full rounded-lg ">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full my-5">
        <h2 className="text-blue-600 text-3xl  font-bold">Connect with Us</h2>
        <h1 className="text-xl md:text-3xl font-bold">We’re Here to Help – Let’s Talk!</h1>
        <p className="text-md md:text-lg text-gray-500 mb-7">
          Got questions or need assistance? Send us a message, and we’ll be in touch within 30 minutes during business hours.
        </p>
        
        {error && <p className="text-red-500">{error}</p>}
        {successMessage && <p className="text-green-500">{successMessage}</p>}

        <div>
          <label htmlFor="name" className="block text-lg font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            required
            value={formData.name}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border border-gray-200 bg-gray-100 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-lg font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            required
            value={formData.email}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border border-gray-200 bg-gray-100 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-lg font-medium text-gray-700">Message</label>
          <textarea
            name="message"
            id="message"
            placeholder="Your message here"
            required
            value={formData.message}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border border-gray-200 bg-gray-100 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          ></textarea>
        </div>
        
        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

        <div className="w-full md:w-auto my-4 sm:my-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`border-2 rounded-xl px-4 py-2 transition duration-300 ease-in-out ${
              isSubmitting ? 'bg-gray-400 text-gray-200' : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
            }`}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
