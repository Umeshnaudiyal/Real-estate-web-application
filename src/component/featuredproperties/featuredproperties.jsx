import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';
import { get_listing } from '../../Services/api/propertylisting';
const PropertyShowcase = () => {
  const [propertiesdata, setpropertiesdata] = useState();
  const getpropertiesdata = async () => {
    const res=await get_listing();
    try {
      if (res) {
        const data = await res.data;
        const propdata = data.filter((Val, idx) => {
          if (Val.id < 4) {
            return Val;
          }
        })
        setpropertiesdata(propdata);
      }
    }
    catch (err) {
      console.log(err);
    }

  }
  useEffect(() => {
    getpropertiesdata()
  }, []);
  console.log(propertiesdata);
  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8 mt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-[40px] font-bold text-[#1E3A8A] mb-4 sm:mb-0">
            Featured Property
          </h1>
          <button className="flex items-center gap-2 px-4 md:px-[20px] py-2 md:py-[10px]  border-[2px] border-[#1E3A8A] rounded-full hover:border-blue-500 hover:text-blue-500 transition-all duration-200 text-[18px] md:text-[#1E3A8A] font-medium shadow-sm hover:shadow-md">
            See 268 New Projects
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">

          {/* Large Featured Property - Left Side */}
          <div className="lg:col-span-7">
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                  alt="Kenanga Residence - Modern luxury home with pool"
                  className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                {/* Property Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <p className="text-white/90 text-xs md:text-sm mb-1 md:mb-2 font-medium">
                    By Finder & Projects
                  </p>
                  <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold">
                    Kenanga Residence
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Two Column Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6 h-full">

              {/* Top Right Property */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
                <div className="relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80"
                    alt="Modern property interior with pool view"
                    className="w-full h-48 sm:h-56 md:h-64 lg:h-[240px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Bottom Right - Two Properties Side by Side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">

                {/* Bottom Left Property */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
                  <div className="relative overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80"
                      alt="Contemporary residential building"
                      className="w-full h-32 sm:h-40 md:h-48 lg:h-[240px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>

                {/* Bottom Right Property */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
                  <div className="relative overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                      alt="Modern apartment complex"
                      className="w-full h-32 sm:h-40 md:h-48 lg:h-[240px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Mobile-Only Additional Properties Grid */}
        <div className="block sm:hidden mt-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Luxury villa"
                className="w-full h-24 object-cover"
              />
              <div className="p-2">
                <p className="text-xs text-gray-600">Ocean View</p>
                <h4 className="text-sm font-semibold text-gray-900 truncate">Seaside Villa</h4>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Modern penthouse"
                className="w-full h-24 object-cover"
              />
              <div className="p-2">
                <p className="text-xs text-gray-600">City Center</p>
                <h4 className="text-sm font-semibold text-gray-900 truncate">Urban Heights</h4>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

export default PropertyShowcase;