import React from 'react';
import { Shield, MapPin, DollarSign } from 'lucide-react';
import vector from '../../assets/vector.png'
import codicon from '../../assets/codicon.png'
import et_map from '../../assets/et_map.png'
// JSON data matching the exact content from the image
const sectionData = {
  "title": "We Provide Latest Properties",
  "subtitle": "For Our Valuable Clients",
  "features": [
    {
      "id": 1,
      "icon": vector,
      "title": "Budget Friendly",
      "description": "Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed."
    },
    {
      "id": 2,
      "icon": codicon,
      "title": "Trusted By Thousand",
      "description": "Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed."
    },
    {
      "id": 3,
      "icon": et_map,
      "title": "Prime Location",
      "description": "Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed."
    }
  ]
};

// Icon component to render different icons
// const FeatureIcon = ({ type }) => {
//   const iconProps = {
//     size: 24,
//     className: "text-blue-700"
//   };

//   switch (type) {
//     case 'budget':
//       return <DollarSign {...iconProps} />;
//     case 'trusted':
//       return <Shield {...iconProps} />;
//     case 'location':
//       return <MapPin {...iconProps} />;
//     default:
//       return <Shield {...iconProps} />;
//   }
// };

// Feature Item Component - exactly matching the image layout
const FeatureItem = ({ feature }) => {
  return (
    <div className="flex items-center justify-center w-full gap-4 mb-10">
      {/* Icon Container - circular blue background */}
      <div className="flex-shrink-0 w-12 h-12  rounded-full flex items-center justify-center">
        <img src={feature.icon} />
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <h3 className="text-[28px] font-semibold text-[#1E3A8A] mb-3 leading-tight">
          {feature.title}
        </h3>
        <p className="text-gray-600 leading-relaxed text-sm font-normal">
          {feature.description}
        </p>
      </div>
    </div>
  );
};

// Main Properties Features Section Component - exact replica
const Newsletter = () => {
  const { title, subtitle, features } = sectionData;

  return (
    <section className="py-20  ">
      <div className="">

        {/* Main Grid Layout - exactly like the image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 sm:gap-16 gap-24 items-start  ">

          {/* Left Side - Images exactly positioned like in the image */}
          <div className="relative ">
            {/* Top image - modern white house */}
            <div className="relative sm:w-[510px] sm:h-[533px] h-[300px]  w-[280px ] mb-6 border-[10px] border-[#EEEEEE]">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Modern white house"
                className="w-full h-full object-cover  shadow-lg"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/400x250/f1f5f9/64748b?text=Modern+House`;
                }}
              />
            </div>

            {/* Bottom image - A-frame house, positioned to overlap slightly */}
            <div className="absolute right-4 bottom-[-68px]  w-[200px] h-[220px] sm:w-[408px] sm:h-[405px] border-[10px] border-[#EEEEEE] ">
              <img
                src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="A-frame wooden house"
                className="w-full h-full object-cover  shadow-lg"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/450x300/f1f5f9/64748b?text=A-Frame+House`;
                }}
              />
            </div>
          </div>

          {/* Right Side - Content exactly matching the image */}
          <div className="lg:pl-8">

            {/* Section Header - exact text and styling */}
            <div className="mb-12">
              <h2 className="text-4xl text-center lg:text-[40px] font-bold text-[#1E3A8A] leading-tight mb-2">
                {title}
              </h2>
              <h3 className="text-4xl text-center lg:text-[40px] font-bold text-[#1E3A8A] leading-tight">
                {subtitle}
              </h3>
            </div>

            {/* Features List  */}
            <div>
              {features.map((feature) => (
                <FeatureItem key={feature.id} feature={feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;