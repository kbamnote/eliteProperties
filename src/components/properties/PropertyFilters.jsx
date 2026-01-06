import React, { useState } from 'react'

const PropertyFilters = () => {
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [priceRange, setPriceRange] = useState('')

  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Gurgaon']
  const types = ['Residential', 'Commercial', 'Villa', 'Apartment', 'Penthouse', 'Office Space']

  return (
    <div className="py-12 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div>
            <h2 className="text-2xl font-light text-gray-700 tracking-wide">Find Your Perfect Property</h2>
            <div className="w-12 h-0.5 bg-amber-600 mt-2"></div>
          </div>
          
          <div className="flex flex-wrap gap-4 w-full md:w-auto">
            <select 
              className="bg-stone-50 border border-gray-300 text-gray-700 px-4 py-2 font-light focus:ring-amber-600 focus:border-amber-600 focus:outline-none transition-all duration-300"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="">All Locations</option>
              {locations.map((loc, index) => (
                <option key={index} value={loc}>{loc}</option>
              ))}
            </select>
            
            <select 
              className="bg-stone-50 border border-gray-300 text-gray-700 px-4 py-2 font-light focus:ring-amber-600 focus:border-amber-600 focus:outline-none transition-all duration-300"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="">All Types</option>
              {types.map((type, index) => (
                <option key={index} value={type}>{type}</option>
              ))}
            </select>
            
            <select 
              className="bg-stone-50 border border-gray-300 text-gray-700 px-4 py-2 font-light focus:ring-amber-600 focus:border-amber-600 focus:outline-none transition-all duration-300"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
            >
              <option value="">Any Price</option>
              <option value="under-50l">Under ₹50 Lakhs</option>
              <option value="50l-1cr">₹50 Lakhs - ₹1 Crore</option>
              <option value="1cr-3cr">₹1 - ₹3 Crores</option>
              <option value="3cr-5cr">₹3 - ₹5 Crores</option>
              <option value="over-5cr">Over ₹5 Crores</option>
            </select>
            
            <button className="bg-amber-600 text-white px-6 py-2 font-light tracking-wider hover:bg-amber-700 transition-all duration-300">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyFilters