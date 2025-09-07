import React, { useState, useEffect } from 'react';
import { Search, MapPin, Home, Globe, ChevronDown } from 'lucide-react';

const RealEstateHero = ({
  title,
  subtitle,
  backgroundImage,
  searchPlaceholder,
  onSearch,
  propertyTypes,
  countries,
  listingTypes,
  selectedListingType,
  setSelectedListingType,
  val
}) => {
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedPropertyType, setSelectedPropertyType] = useState('House');
  const [selectedCountry, setSelectedCountry] = useState('Indonesia');


  // const [selectedListingType, setSelectedListingType] = useState('For Rent');

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);
  console.log(backgroundImage)
  const handleSearch = () => {
    onSearch({
      location: searchLocation,
      propertyType: selectedPropertyType,
      country: selectedCountry,
      listingType: selectedListingType
    });
  };
  console.log(backgroundImage);
  console.log(val)
  console.log(selectedListingType == "For Rent");
  const CustomDropdown = ({ value, options, onChange, icon: Icon, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="relative flex-1 min-w-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-2 lg:px-6 py-3 lg:py-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group border border-gray-100"
        >
          <div className="flex items-center space-x-1 md:space-x-3 min-w-0">
            <Icon className="w-4 h-4 md:w-5 md:h-5 text-gray-500 group-hover:text-blue-600 transition-colors flex-shrink-0" />
            <span className="font-medium text-gray-700 text-sm md:text-base truncate">{value}</span>
          </div>
          <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
            {options.map((option, index) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className="w-full px-4 md:px-6 py-3 text-left hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 border-b border-gray-50 last:border-none text-sm md:text-base"
                style={{
                  animationDelay: `${index * 50}ms`
                }}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative h-[527px] flex flex-col ">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center rounded-4xl"
        style={{ backgroundImage: `url(${backgroundImage}) ` }}
      />

      {/* Dark overlay to match the image */}
      <div className="absolute " />

      {/* Main Content */}
      <div className=" z-10 flex-1 flex flex-col">
        {/* Top Section with List Property Button */}
        <div className="flex justify-end p-4 md:p-8">
          <div className={`absolute lg:right-34 lg:bottom-26 bottom-[18rem] right-8 transform transition-all duration-1000 delay-200 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
            {selectedListingType === 'For Rent' ? <button className="relative px-6 py-3 bg-white/90  backdrop-blur-sm text-[#1E3A8A] font-normal rounded-full hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg text-[18px] md:text-base">
              List Your Property
            </button> : <div></div>}
          </div>
        </div>

        {/* Center Content */}
        <div className={` flex-1 flex items-stretch gap-28 h-full   justify-center px-4 md:px-8 pb-20`}>
          <div className={`w-full max-w-4xl`}>
            {/* Header Section */}
            <div className={` mb-8 md:mb-12 transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${selectedListingType === 'For Rent' ? 'text-center' : 'absolute bottom-13 lg:left-26 sm:left-10 left-2'}`}>
              <h1 className="text-3xl  lg:text-[48px] font-bold text-white mb-2 md:mb-3  ">
                {title}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto  ">
                {subtitle}
              </p>
            </div>

            {/* Search Section */}
            <div className={`transform transition-all duration-1000 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              {/* Main Search Bar */}
              <div className="mb-6 md:mb-8 px-4">
                {selectedListingType === 'For Rent' ? <div className="flex absolute sm:left-[-12px] left-[-4px] top-36 items-center bg-white rounded-lg shadow-xl p-2 hover:shadow-2xl transition-all duration-300 group w-[60%]">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-gray-400 ml-4 md:ml-6 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                  <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="flex-1 px-3 md:px-4 py-2 md:py-2 text-base md:text-lg bg-transparent outline-none placeholder-[#979797] min-w-0 placeholder:text-[20px] placeholder:font-normal"
                  />
                  <button
                    onClick={handleSearch}
                    className="p-2 md:p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all duration-300 hover:scale-105 shadow-lg mr-2 flex-shrink-0"
                  >
                    <Search className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div> : <div></div>}
              </div>
              {/* Bottom Controls */}
              <div className={`${selectedListingType === 'For Rent' ? 'lg:bottom-[-21.5rem] bottom-[-28rem]' : 'lg:bottom-[-29.5rem] bottom-[-14rem]'} bg-white/95 absolute right-[-5px]   lg:left-[-10px] backdrop-blur-sm rounded-[50px] p-4  lg:px-14  md:py-4  shadow-xl mx-4  `}>
                {/* Filter Options */}
                <div className="flex flex-col lg:flex-row justify-around  items-center md:gap-4 gap-2">
                  <div className="transform hover:scale-105 transition-all duration-300">
                    <CustomDropdown
                      value={selectedListingType}
                      options={listingTypes}
                      onChange={setSelectedListingType}
                      icon={Search}
                    />
                  </div>

                  <div className="transform hover:scale-105 transition-all duration-300">
                    <CustomDropdown
                      value={selectedPropertyType}
                      options={propertyTypes}
                      onChange={setSelectedPropertyType}
                      icon={Home}
                    />
                  </div>

                  <div className="transform hover:scale-105 transition-all duration-300">
                    <CustomDropdown
                      value={selectedCountry}
                      options={countries}
                      onChange={setSelectedCountry}
                      icon={Globe}
                    />
                  </div>

                  <button
                    onClick={handleSearch}
                    className="px-6 md:px-8 py-3 md:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group text-sm md:text-base whitespace-nowrap"
                  >
                    <span>Find Property</span>
                    <Search className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle floating animations */}
      <div className="absolute top-1/3 left-4 md:left-10 w-12 h-12 md:w-20 md:h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-1/3 right-4 md:right-10 w-8 h-8 md:w-16 md:h-16 bg-indigo-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
    </div>
  );
};

export default RealEstateHero;