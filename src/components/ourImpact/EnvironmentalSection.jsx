import React from 'react'
import { motion } from 'framer-motion'

const EnvironmentalSection = () => {
  const initiatives = [
    {
      title: "Sustainable Development",
      description: "Implementing eco-friendly building practices and using sustainable materials in all our projects.",
      icon: "🌱"
    },
    {
      title: "Green Spaces",
      description: "Creating parks and green areas in our developments to enhance urban biodiversity.",
      icon: "🌳"
    },
    {
      title: "Energy Efficiency",
      description: "Installing solar panels and energy-efficient systems in our properties.",
      icon: "☀️"
    },
    {
      title: "Water Conservation",
      description: "Implementing rainwater harvesting and water recycling systems.",
      icon: "💧"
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
    <div className="py-20 bg-white">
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
            Environmental <span className="text-amber-600">Initiatives</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Our commitment to protecting the environment through responsible development practices
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {initiatives.map((initiative, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-stone-50 p-8 text-center group hover:shadow-xl transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Circle */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-600 opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="text-6xl mb-6 text-center"
              >
                {initiative.icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-light text-gray-800 mb-4 tracking-wide group-hover:text-amber-600 transition-colors duration-300">
                {initiative.title}
              </h3>

              {/* Divider */}
              <div className="w-12 h-0.5 bg-amber-600 mx-auto mb-4 group-hover:w-20 transition-all duration-300"></div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {initiative.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Green Commitment Section */}
        <div className="mt-20 flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <div className="relative overflow-hidden shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80"
                alt="Sustainable Development"
                className="w-full h-[500px] object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Overlay Badge */}
              <div className="absolute bottom-8 left-8 bg-amber-600 text-white px-6 py-3">
                <p className="text-sm font-light tracking-widest">LEED CERTIFIED</p>
              </div>
            </div>
          </motion.div>
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <h3 className="text-3xl md:text-4xl font-light text-gray-700 mb-6 tracking-wide">
              Our <span className="text-amber-600">Green Commitment</span>
            </h3>
            <div className="w-16 h-0.5 bg-amber-600 mb-6"></div>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
              At Elite Properties, we believe that luxury and sustainability go hand in hand. Our developments are designed to minimize environmental impact while maximizing the quality of life for our residents across India.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
              We work with leading environmental experts to ensure our projects meet the highest standards of sustainability, creating spaces that will thrive for generations to come.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-amber-600 text-white px-6 py-3 font-light tracking-wider hover:bg-amber-700 transition-all duration-300"
              >
                View Certifications
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-amber-600 text-amber-600 px-6 py-3 font-light tracking-wider hover:bg-amber-600 hover:text-white transition-all duration-300"
              >
                Sustainability Report
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default EnvironmentalSection