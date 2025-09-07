import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email && email.includes('@')) {
      console.log('Email submitted:', email);
      alert('Thank you for subscribing!');
      setEmail('');
    } else {
      alert('Please enter a valid email address');
    }
  };

  return (
    <div className="w-full sm:h-[569px] h-[500px] bg-gradient-to-br from-[#1E3A8ACC] via-[#1E3A8ACC] to-purple-700 relative sm:mt-18">
      {/* Main Content - Centered */}
      <div className="absolute inset-0 flex  justify-center px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center w-full max-w-2xl">
          {/* Main Heading */}
          <h1 className="text-white text-3xl sm:text-[40px] md:text-[50px] lg:text-5xl font-bold mb-6 sm:mb-8 tracking-wide leading-tight">
            Get in Touch with Us
          </h1>

          {/* Subtitle */}
          <p className="text-white text-lg sm:text-xl md:text-[32px] mb-8 sm:mb-6 font-normal leading-relaxed px-4 sm:px-0">
            Subscribe now for exclusive<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>property insights and deals!
          </p>

          {/* Email Input Container */}
          <div className="flex flex-row items-center bg-[#D9D9D9] bg-opacity-25 rounded-full p-1.5 w-full max-w-sm sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto gap-2 sm:gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent text-white placeholder-[#555555] px-4 sm:px-6 py-2.5 sm:py-3 outline-none text-sm sm:text-base sm:rounded-none"
            />
            <button
              onClick={handleSubmit}
              className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2.5 rounded-full font-medium text-sm sm:text-base transition-colors duration-200 whitespace-nowrap"
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto gap-4 lg:gap-0">

          {/* Logo - Always on top on mobile, left on desktop */}
          <div className="flex items-center order-1 lg:order-1">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-white rounded-lg flex items-center justify-center mr-2 sm:mr-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <span className="text-white text-lg sm:text-xl font-semibold">PropBot</span>
          </div>

          {/* Navigation - Center on desktop, below logo on mobile */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 order-2 lg:order-2">
            <a href="#" className="text-white text-sm sm:text-base hover:text-gray-200 transition-colors">
              For Sale
            </a>
            <a href="#" className="text-white text-sm sm:text-base hover:text-gray-200 transition-colors">
              Rentals
            </a>
            <a href="#" className="text-white text-sm sm:text-base hover:text-gray-200 transition-colors">
              New Projects
            </a>
            <a href="#" className="text-white text-sm sm:text-base hover:text-gray-200 transition-colors">
              Property News
            </a>
          </div>

          {/* Copyright - Bottom on mobile, right on desktop */}
          <div className="text-white text-xs sm:text-sm opacity-90 order-3 lg:order-3 text-center lg:text-right">
            @2025 Propbot. All rights reserved
          </div>
        </div>
      </div>
    </div>
  );
}