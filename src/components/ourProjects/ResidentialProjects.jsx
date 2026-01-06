import React from 'react'

const ResidentialProjects = () => {
  const residentialProjects = [
    {
      title: "Elite Heights",
      location: "Mumbai, India",
      price: "₹2.5 Cr Onwards",
      size: "2-4 BHK",
      description: "Luxury apartments with premium amenities and panoramic city views.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
    },
    {
      title: "Riverside Villas",
      location: "Hyderabad, India",
      price: "₹5 Cr Onwards",
      size: "3-5 BHK",
      description: "Exclusive waterfront villas with private gardens and luxury features.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
    },
    {
      title: "Garden Estates",
      location: "Chennai, India",
      price: "₹1.8 Cr Onwards",
      size: "2-3 BHK",
      description: "Green living spaces with modern architecture and eco-friendly features.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
            Residential <span className="text-amber-600">Projects</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Luxury living spaces designed for the discerning homeowner
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {residentialProjects.map((project, index) => (
            <div key={index} className="bg-stone-50 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-amber-600 px-6 py-3 font-light tracking-wider hover:bg-stone-50 transition-all duration-300">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-gray-500 text-sm font-light">{project.location}</span>
                  <span className="text-amber-600 font-light tracking-wide">{project.price}</span>
                </div>
                
                <h3 className="text-2xl font-light text-gray-700 mb-3 tracking-wide group-hover:text-amber-600 transition-colors duration-300">{project.title}</h3>
                <div className="w-12 h-0.5 bg-amber-600 mb-4 group-hover:w-20 transition-all duration-300"></div>
                <p className="text-gray-600 mb-4 leading-relaxed font-light">{project.description}</p>
                
                <div className="flex justify-between text-sm text-gray-600 font-light">
                  <span>{project.size}</span>
                  <span className="text-amber-600">Available</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResidentialProjects