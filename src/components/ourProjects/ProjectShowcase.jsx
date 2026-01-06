import React from 'react'

const ProjectShowcase = () => {
  const projects = [
    {
      title: "Elite Heights",
      location: "Mumbai, India",
      type: "Residential",
      description: "Luxury apartments with premium amenities and panoramic city views.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
    },
    {
      title: "Business Hub Tower",
      location: "Bangalore, India",
      type: "Commercial",
      description: "Modern office spaces designed for innovation and collaboration.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
    },
    {
      title: "Riverside Villas",
      location: "Hyderabad, India",
      type: "Residential",
      description: "Exclusive waterfront villas with private gardens and luxury features.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
    },
    {
      title: "Tech Park Complex",
      location: "Pune, India",
      type: "Commercial",
      description: "State-of-the-art commercial complex for tech companies and startups.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
            Featured <span className="text-amber-600">Projects</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Our portfolio of exceptional developments across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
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
                  <span className="bg-amber-600 text-white px-3 py-1 text-sm font-light tracking-widest">
                    {project.type}
                  </span>
                  <span className="text-gray-500 text-sm font-light">{project.location}</span>
                </div>
                
                <h3 className="text-2xl font-light text-gray-700 mb-3 tracking-wide group-hover:text-amber-600 transition-colors duration-300">{project.title}</h3>
                <div className="w-12 h-0.5 bg-amber-600 mb-4 group-hover:w-20 transition-all duration-300"></div>
                <p className="text-gray-600 leading-relaxed font-light">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectShowcase