import React from 'react'

const PropertiesHeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Luxury Properties"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-6xl font-light text-white mb-6 tracking-wide">
          Premium <span className="text-amber-600">Properties</span>
        </h1>
        <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8 font-light">
          Discover our exclusive collection of luxury residential and commercial properties
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button className="bg-amber-600 text-white px-8 py-3 font-light tracking-wider hover:bg-amber-700 transition-all duration-300">
            Browse Properties
          </button>
          <button className="border-2 border-amber-600 text-amber-600 px-8 py-3 font-light tracking-wider hover:bg-amber-600 hover:text-white transition-all duration-300">
            Contact Agent
          </button>
        </div>
      </div>
      
    
    </div>
  )
}

export default PropertiesHeroSection