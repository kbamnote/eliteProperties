import React from 'react'
import PropertiesHeroSection from './PropertiesHeroSection'
import PropertyListings from './PropertyListings'
import PropertyFilters from './PropertyFilters'
import PropertyShowcase from './PropertyShowcase'

const PropertiesPage = () => {
  return (
   <>
   <PropertiesHeroSection/>
   <PropertyFilters/>
   <PropertyShowcase/>
   <PropertyListings/>
   
   </>
  )
}

export default PropertiesPage