import React from 'react'

const PropertyListings = () => {
  const properties = [
    {
      id: 1,
      title: "Luxury Apartment in Bandra",
      location: "Mumbai, India",
      price: "₹3.2 Cr",
      type: "Residential",
      bedrooms: "3 BHK",
      area: "1,800 sq ft",
      description: "Stunning apartment with sea view and premium amenities",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
    },
    {
      id: 2,
      title: "Corporate Office Space",
      location: "HITEC City, Hyderabad",
      price: "₹2.5 Cr",
      type: "Commercial",
      bedrooms: "Open Plan",
      area: "2,200 sq ft",
      description: "Modern office space with state-of-the-art infrastructure",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
    },
    {
      id: 3,
      title: "Gated Community Villa",
      location: "Whitefield, Bangalore",
      price: "₹4.8 Cr",
      type: "Residential",
      bedrooms: "4 BHK",
      area: "3,500 sq ft",
      description: "Spacious villa in secure gated community with club house",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
    },
    {
      id: 4,
      title: "Retail Shopping Space",
      location: "Connaught Place, Delhi",
      price: "₹6.5 Cr",
      type: "Commercial",
      bedrooms: "N/A",
      area: "1,200 sq ft",
      description: "Prime retail location with high footfall",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
    },
    {
      id: 5,
      title: "Penthouse with Terrace",
      location: "Gachibowli, Hyderabad",
      price: "₹5.5 Cr",
      type: "Residential",
      bedrooms: "3 BHK",
      area: "2,800 sq ft",
      description: "Luxurious penthouse with private terrace and city views",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
    },
    {
      id: 6,
      title: "Tech Park Office",
      location: "Magarpatta, Pune",
      price: "₹3.8 Cr",
      type: "Commercial",
      bedrooms: "N/A",
      area: "3,000 sq ft",
      description: "Spacious office in tech hub with excellent connectivity",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
            All <span className="text-amber-600">Properties</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Browse our complete inventory of premium properties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-stone-50 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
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
                <div className="w-12 h-0.5 bg-amber-600 mb-3 group-hover:w-20 transition-all duration-300"></div>
                <p className="text-gray-600 text-sm mb-3 font-light">{property.location}</p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed font-light">{property.description}</p>
                
                <div className="flex justify-between text-sm text-gray-600 mb-4 font-light">
                  <span>{property.bedrooms}</span>
                  <span>{property.area}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <button className="text-amber-600 font-light tracking-wide hover:text-amber-700 transition-colors duration-300">
                    View Details →
                  </button>
                  <button className="bg-amber-600 text-white px-4 py-2 text-sm font-light tracking-wider hover:bg-amber-700 transition-all duration-300">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
       
      </div>
    </div>
  )
}

export default PropertyListings