import React from 'react';
import { MapPin, Bookmark } from 'lucide-react';

const PropertyListing = () => {
    const properties = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            location: "Green Villa, Uttar Pradesh",
            description: "Spacious 3BHK apartment in a prime location with modern amenities.",
            price: "$450,000"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            location: "Green Villa, Uttar Pradesh",
            description: "Spacious 3BHK apartment in a prime location with modern amenities.",
            price: "$450,000"
        }
    ];

    return (
        <div className=" mx-auto p-6  min-h-screen mt-14">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                    Featured Property
                </h1>
                <button className="flex items-center gap-2 px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200 font-medium">
                    See 268 New Projects
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Property Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-8 gap-26">
                {properties.map((property) => (
                    <div key={property.id} className="bg-white rounded-2xl shadow-lg   hover:shadow-xl transition-shadow duration-300">
                        {/* Property Image */}
                        <div className="relative h-80 md:h-96">
                            <img
                                src={property.image}
                                alt={property.location}
                                className="w-full h-full object-cover"
                            />

                            {/* Bookmark Icon */}
                            <button className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors">
                                <Bookmark className="w-5 h-5 text-blue-600" />
                            </button>

                            {/* Property Info Overlay */}
                            <div className="absolute bottom-[-100px] md:left-4 md:right-4 left-0 right-0 bg-white m-4 rounded-xl p-4 shadow-lg">
                                <div className="flex items-start gap-3 mb-3">
                                    <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800 text-lg mb-1">
                                            {property.location}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {property.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Price and Button */}
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold text-gray-800">
                                        {property.price}
                                    </span>
                                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                                        Know More
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PropertyListing;