import React from 'react';
import { MapPin, Star } from 'lucide-react';

// JSON data for properties

// Property Card Component
const PropertyCard = ({ property }) => {
  const { image, location, rating, maxRating, title, price, currency } = property;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US').format(price);
  };

  return (
    <div className="bg-[#F1F1F1] rounded-xl shadow-md lg:h-[480px]  overflow-hidden lg:overflow-visible  hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Property Image */}
      <div className="relative h-[260px] lg:w-[341px]  rounded-t-lg overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/400x300/e2e8f0/64748b?text=Property+Image`;
          }}
        />
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Location and Rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="w-4 h-4 mr-1.5 text-gray-400" />
            <span className="font-medium">{location}</span>
          </div>
          <div className="flex items-center">
            <Star className="w-4 h-4 mr-1 text-amber-400 fill-current" />
            <span className="text-sm font-semibold text-gray-700">
              {rating}/{maxRating}
            </span>
          </div>
        </div>

        {/* Property Description */}
        <p className="text-gray-700 text-sm mb-6 leading-relaxed line-clamp-3">
          {title}
        </p>

        {/* Action Button and Price */}
        <div className="flex items-center justify-between">
          <button className="bg-[#1E3A8A] hover:bg-blue-800 text-white lg:px-[35px] lg:py-[15px] py-4 px-6 rounded-full font-semibold text-[16px] transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Buy Now
          </button>
          <div className="text-right">
            <span className="text-[20px] font-bold text-gray-900">
              {currency}{formatPrice(price)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header = ({ title, subtitle }) => {
  return (
    <div className="max-w-[90vw] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">
      <div className="flex-1">
        <h1 className="text-4xl lg:text-[40px] font-bold text-[#1E3A8A] mb-4 ">
          {title}
        </h1>
        <p className="text-[#555555] text-[20px] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
      <div className="flex-shrink-0">
        <button className="bg-[#1E3A8A] hover:bg-blue-800 text-[18px] px-[35px] py-[15px] rounded-full font-semibold text-[#FFFFFF] transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap">
          View More Properties
        </button>
      </div>
    </div>
  );
};

// Properties Grid Component
const PropertiesGrid = ({ properties }) => {
  return (
    <div className=" lg:pl-18 grid grid-cols-1 sm:grid-cols-2 lg:flex  gap-8">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};

// Main App Component
const Sellandbuyproperties = ({ propertiesData }) => {
  const { title, subtitle, properties } = propertiesData;

  return (
    <div className="min-h-screen overflow-x-hidden ">
      {/* Main Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header Section */}
        <Header title={title} subtitle={subtitle} />

        {/* Properties Grid */}
        <PropertiesGrid properties={properties} />

        {/* Bottom CTA Section */}

      </div>
    </div>
  );
};

export default Sellandbuyproperties;