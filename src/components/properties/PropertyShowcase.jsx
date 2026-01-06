import React from 'react'

const PropertyShowcase = () => {
  const featuredProperties = [
    {
      title: "Elite Heights Penthouse",
      location: "Mumbai, India",
      price: "₹8.5 Cr",
      type: "Residential",
      bedrooms: "4 BHK",
      area: "3,200 sq ft",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
    },
    {
      title: "Business Hub Executive Office",
      location: "Bangalore, India",
      price: "₹4.2 Cr",
      type: "Commercial",
      bedrooms: "Open Plan",
      area: "2,500 sq ft",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80"
    },
    {
      title: "Riverside Villa Estate",
      location: "Hyderabad, India",
      price: "₹6.8 Cr",
      type: "Residential",
      bedrooms: "5 BHK",
      area: "4,500 sq ft",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
            Featured <span className="text-amber-600">Properties</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Handpicked luxury properties that define excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <div key={index} className="bg-stone-50 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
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
                  <span className="bg-amber-600 text-white px-3 py-1 text-sm font-light tracking-widest">
                    {property.type}
                  </span>
                  <span className="text-amber-600 font-light text-lg tracking-wide">{property.price}</span>
                </div>
                
                <h3 className="text-xl font-light text-gray-700 mb-2 tracking-wide group-hover:text-amber-600 transition-colors duration-300">{property.title}</h3>
                <div className="w-12 h-0.5 bg-amber-600 mb-4 group-hover:w-20 transition-all duration-300"></div>
                <p className="text-gray-600 text-sm mb-4 font-light">{property.location}</p>
                
                <div className="flex justify-between text-sm text-gray-600 font-light">
                  <span>{property.bedrooms}</span>
                  <span>{property.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PropertyShowcase