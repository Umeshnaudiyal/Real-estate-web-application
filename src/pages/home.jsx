import React, { useContext, useState } from 'react';
import RealEstateHero from '../component/herosection/hero';
import background from '../assets/herobg.jpg'
import WhatWeDo from '../component/whatwedo/whatwedo';
import PropertyShowcase from '../component/featuredproperties/featuredproperties';
import Sellandbuyproperties from '../component/propertieslist/properties';
import JourneyForm from '../component/journeyform/journeyform';
import Newsletter from '../component/newsletter/newsletter';
import Footer from '../component/footer/footer';
import Navbar from '../component/navbar/navbar';
import { useAuth } from '../context/authcontex';

function Home() {

  const [selectedListingType, setselectedListingType] = useState('For Rent');
  const sellpropertiesData = {
    "title": "Best Properties Available For Sale",
    "subtitle": "Browse our top-rated properties for sale, featuring premium listings tailored to your needs. Find your dream home today!",
    "properties": [
      {
        "id": 1,
        "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80",
        "location": "New York, NY",
        "rating": 4.5,
        "maxRating": 5,
        "title": "Spacious 3BHK apartment in a prime location with modern amenities.",
        "price": 450000,
        "currency": "$"
      },
      {
        "id": 2,
        "image": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2832&q=80",
        "location": "New York, NY",
        "rating": 4.5,
        "maxRating": 5,
        "title": "Spacious 3BHK apartment in a prime location with modern amenities.",
        "price": 450000,
        "currency": "$"
      },
      {
        "id": 3,
        "image": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "location": "New York, NY",
        "rating": 4.5,
        "maxRating": 5,
        "title": "Spacious 3BHK apartment in a prime location with modern amenities.",
        "price": 450000,
        "currency": "$"
      },
      {
        "id": 4,
        "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "location": "New York, NY",
        "rating": 4.1,
        "maxRating": 5,
        "title": "Spacious 3BHK apartment in a prime location with modern amenities.",
        "price": 450000,
        "currency": "$"
      }
    ]
  };

  return (<>
    <Navbar />
    <div className='sm:max-w-[94vw] w-[100vw] mx-auto px-2 sm:px-6 lg:px-8 pt-[2rem]'>
      <RealEstateHero
        title="Find Your Dream Home in One Click!"
        subtitle="Discover, Buy, or Rent Verified Properties with Ease."
        searchPlaceholder="Search Location...."
        backgroundImage={background}
        listingTypes={['House', 'Apartment']}
        onSearch={(data) => console.log('Search data:', data)}
        countries={['USA', 'Canada', 'UK']}
        setselectedListingType={setselectedListingType}
        selectedListingType={selectedListingType}
        propertyTypes={['House', 'Apartment', 'Condo']} />
      <WhatWeDo />

      <PropertyShowcase /> </div>
    <div className='w-[100vw]'>
      <Sellandbuyproperties propertiesData={sellpropertiesData} />
      <Sellandbuyproperties propertiesData={sellpropertiesData} />
      <div className='sm:max-w-[94vw] w-[100vw] mx-auto px-2  sm:px-6 lg:px-8 pt-[2rem]'>
        <JourneyForm />
        <Newsletter />

      </div>
      <Footer />     </div>
  </>);
}

export default Home;