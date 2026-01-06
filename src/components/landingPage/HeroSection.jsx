import React from 'react'
import heroVideo from '../../assets/WhatsApp Video 2026-01-05 at 11.40.10 AM.mp4'

const HeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      
      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-opacity-50"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 tracking-tight">
          Elite Properties
        </h1>
        <p className="text-xl md:text-2xl text-center mb-8 max-w-2xl font-light">
          Discover Luxury Living in the World's Most Prestigious Locations
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button className="bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all duration-300">
            Explore Properties
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition-all duration-300">
            Contact Us
          </button>
        </div>
      </div>
      
     
    </div>
  )
}

export default HeroSection