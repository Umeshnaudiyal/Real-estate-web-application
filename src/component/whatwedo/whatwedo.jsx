import React from 'react';
import { BarChart3, Home, Brain, Shield } from 'lucide-react';
import './whatwedo.css'
const WhatWeDo = () => {
  const services = [
    {
      icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
      title: "Buy & Sell Properties",
      description: "Find verified homes for sale or list your property with ease."
    },
    {
      icon: <Home className="w-8 h-8 text-blue-600" />,
      title: "Find Rental Homes",
      description: "Browse through thousands of rental options suited to your needs"
    },
    {
      icon: <Brain className="w-8 h-8 text-blue-600" />,
      title: "Smart AI Property Search",
      description: "Get instant recommendations based on your budget & location"
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Safe & Secure Transactions",
      description: "Verified listings & secure deals to ensure a smooth experience."
    }
  ];

  return (
    <div className="w-full lg:mt-10 mt-24 bg-white pt-16 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            What We Do?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Helping you find, buy, and rent the perfect property with ease.
          </p>
        </div>

        {/* Services Grid */}
        <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="whatwedomain group bg-[#EEEEEE] rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:bg-white hover:scale-105 cursor-pointer"
            >
              {/* Icon Container */}
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md group-hover:shadow-lg transition-shadow duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4 leading-tight">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        {/* <div className="text-center mt-16">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-full transition-colors duration-300 text-lg shadow-lg hover:shadow-xl">
            Get Started Today
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default WhatWeDo;