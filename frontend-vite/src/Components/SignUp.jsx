import React from 'react';

const Signup = () => {
  return (
    <div>
      <div className="w-screen bg-gray-900 mb-0 mt-10 md:mb-5" style={{ fontFamily: 'Inter, sans-serif' }}>
        <div className="container mx-auto flex flex-col gap-y-8 md:gap-y-10 px-5 py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 text-gray-200 bg-gray-900">
          <div className="w-full text-center">
            <div className="mb-4 text-white text-3xl md:text-4xl font-extrabold">
              Sign up for our Newsletter
            </div>
            <div className="text-base sm:text-lg">
              Join Our Newsletter: Stay Updated, Exclusive Content, Sign Up
            </div>
          </div>

          <div className="w-full">
            <div className="flex flex-col justify-center sm:flex-row gap-3 w-full">
              <input
                type="text"
                placeholder="Enter your email"
                className="sm:w-2/4 sm:max-w-[400px] h-12 p-3 text-gray-900 border border-solid border-gray-300 rounded-lg shadow"
              />

              <button
                type="submit"
                className="sm:w-1/4 sm:max-w-[180px] h-12 text-white bg-gradient-to-r from-blue-500 to-blue-900 rounded-lg shadow transition-all duration-300 ease-in-out"
              >
                Subscribe
              </button>
            </div>

            <div className="mt-3 text-sm text-center">
              We care about your data in our{' '}
              <u className="cursor-pointer transition-all duration-300 ease-in-out hover:text-gray-50">
                privacy policy
              </u>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
