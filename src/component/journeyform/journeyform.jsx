import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const JourneyForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    userType: '',
    location: ''
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const userTypes = [
    'Buyer',
    'Seller',
    'Renter',
    'Agent',
    'Investor'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUserTypeSelect = (userType) => {
    handleInputChange('userType', userType);
    setIsDropdownOpen(false);
  };

  const handleContinue = () => {
    console.log('Form Data:', formData);
    // Handle form submission here
  };

  return (
    <div className="mt-[10px] ">
      <div className=" ">

        {/* Header Section */}
        <div className=" mb-8">
          <h1 className="text-[35px] lg:text-start text-center md:text-[40px] font-bold text-[#1E3A8A] mb-2  leading-[100%]">
            Start Your Journey Today!
          </h1>
          <p className="text-[#555555] text-[20px] lg:text-start text-center md:text-2xl font-[400]">
            Create a profile in seconds and find your ideal home.
          </p>
        </div>

        {/* Form Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">

          {/* Name Input */}
          <div className="w-full max-w-sm">
            <input
              type="text"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-6 py-4 text-lg border-2 border-[#CCCCCC] rounded-2xl focus:border-blue-500 focus:outline-none transition-colors duration-200 placeholder-[#888888] bg-white shadow-sm hover:shadow-md"
            />
          </div>

          {/* User Type Dropdown */}
          <div className="w-full max-w-sm relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full px-6 py-4 text-lg border-2 border-[#CCCCCC] rounded-2xl focus:border-blue-500 focus:outline-none transition-colors duration-200 bg-white shadow-sm hover:shadow-md flex items-center justify-between"
            >
              <span className={formData.userType ? 'text-gray-900' : 'text-[#888888]'}>
                {formData.userType || 'Select User Type'}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-lg z-10 overflow-hidden">
                {userTypes.map((type, index) => (
                  <button
                    key={index}
                    onClick={() => handleUserTypeSelect(type)}
                    className="w-full px-6 py-4 text-left text-lg hover:bg-blue-50 transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Location Input */}
          <div className="w-full max-w-sm">
            <input
              type="text"
              placeholder="Enter Your Location"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full px-6 py-4 text-lg border-2 border-[#CCCCCC] rounded-2xl focus:border-blue-500 focus:outline-none transition-colors duration-200 placeholder-[#888888] bg-white shadow-sm hover:shadow-md"
            />
          </div>

          {/* Continue Button */}
          <div className="w-full max-w-sm lg:max-w-none lg:w-auto">
            <button
              onClick={handleContinue}
              className="w-full lg:w-auto bg-[#1E3A8A] hover:bg-blue-800 text-white px-[42px] py-[15px] rounded-[50px] font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyForm;