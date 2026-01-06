import React from 'react'
import { motion } from 'framer-motion'

const CommunitySection = () => {
  const communityPrograms = [
    {
      title: "Education Support",
      description: "Funding local schools and educational programs in areas where we develop.",
      icon: "📚"
    },
    {
      title: "Local Employment",
      description: "Creating jobs for local residents during and after construction projects.",
      icon: "👷"
    },
    {
      title: "Infrastructure Development",
      description: "Improving roads, utilities, and public spaces for all community members.",
      icon: "🏗️"
    },
    {
      title: "Healthcare Access",
      description: "Supporting local healthcare facilities and services in our developments.",
      icon: "🏥"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
            Community <span className="text-amber-600">Engagement</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Building more than just properties - creating thriving communities that enhance lives
          </p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {communityPrograms.map((program, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-white p-8 text-center group hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Circle */}
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-amber-600 opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: -10 }}
                className="text-6xl mb-6 text-center"
              >
                {program.icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-light text-gray-800 mb-4 tracking-wide group-hover:text-amber-600 transition-colors duration-300">
                {program.title}
              </h3>

              {/* Divider */}
              <div className="w-12 h-0.5 bg-amber-600 mx-auto mb-4 group-hover:w-20 transition-all duration-300"></div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {program.description}
              </p>

              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Impact Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-2xl relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600 opacity-5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-600 opacity-5 rounded-full -ml-32 -mb-32"></div>
          
          <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:w-1/2"
            >
              <div className="relative overflow-hidden shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80"
                  alt="Community Impact"
                  className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Overlay Stats */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="grid grid-cols-2 gap-4 text-white">
                    <div>
                      <div className="text-3xl font-light text-amber-600">50+</div>
                      <div className="text-xs tracking-wider">Communities</div>
                    </div>
                    <div>
                      <div className="text-3xl font-light text-amber-600">10K+</div>
                      <div className="text-xs tracking-wider">Lives Impacted</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Content Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:w-1/2"
            >
              <h3 className="text-3xl md:text-4xl font-light text-gray-700 mb-6 tracking-wide">
                Making a <span className="text-amber-600">Difference</span>
              </h3>
              <div className="w-16 h-0.5 bg-amber-600 mb-6"></div>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                Our commitment to community development goes beyond the construction of beautiful properties. We actively engage with local communities across India to understand their needs and work together to create lasting positive change.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
                Through partnerships with local organizations and government bodies, we ensure that our developments contribute to the overall well-being and prosperity of the areas where we operate.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-amber-600 text-white px-6 py-3 font-light tracking-wider hover:bg-amber-700 transition-all duration-300"
                >
                  Community Programs
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-amber-600 text-amber-600 px-6 py-3 font-light tracking-wider hover:bg-amber-600 hover:text-white transition-all duration-300"
                >
                  Partner With Us
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CommunitySection