import React, { useState } from 'react';
import RealEstateHero from '../component/herosection/hero';
import background from '../assets/Rectangle.png'
import PropertyListing from '../component/buyproperties/buyproperties';
import Footer from '../component/footer/footer';
import Navbar from '../component/navbar/navbar';
function Listings() {
  const [selectedListingType, setselectedListingType] = useState('For Buy');

  return (<div>
    <Navbar />
    <div className='sm:max-w-[94vw] w-[100vw] mx-auto px-2 sm:px-6 lg:px-8 pt-[2rem]'>
      <RealEstateHero
        title="Featured Properties For Sale"
        subtitle="Discover, Buy, or Rent Verified Properties with Ease."
        backgroundImage={background}
        listingTypes={['House', 'Apartment']}
        onSearch={(data) => console.log('Search data:', data)}
        countries={['USA', 'Canada', 'UK']}
        val={'listings'}
        propertyTypes={['House', 'Apartment', 'Condo']}
        setselectedListingType={setselectedListingType}
        selectedListingType={selectedListingType} />
      <PropertyListing />
    </div>
    <div className='mt-32 sm:mt-12'>
      <Footer />
    </div>
  </div>);
}

export default Listings;