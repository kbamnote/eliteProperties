import React from 'react'
import { motion } from 'framer-motion'

const StoryTimelineSection = () => {
  const timelineEvents = [
    {
      year: "2005",
      title: "Company Founded",
      description: "Elite Properties was founded with a vision to revolutionize luxury real estate in India.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
    },
    {
      year: "2010",
      title: "First Luxury Development",
      description: "Completed our first high-end residential project, establishing our reputation for quality and excellence.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
    },
    {
      year: "2015",
      title: "Expansion Across India",
      description: "Expanded to multiple cities, focusing on prime locations and exclusive properties in major metros.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
    },
    {
      year: "2020",
      title: "Digital Innovation",
      description: "Launched our digital platform, making luxury property search more accessible and transparent.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
    },
    {
      year: "2025",
      title: "Sustainability Focus",
      description: "Committed to sustainable building practices and eco-friendly luxury developments for a better tomorrow.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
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
            Our <span className="text-amber-600">Journey</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            A timeline of milestones that shaped our legacy in luxury real estate
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-amber-200 hidden md:block"></div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-20"
          >
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
              >
                {/* Text Content */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'} text-center md:text-inherit`}>
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="inline-block text-amber-600 font-light text-3xl mb-2"
                  >
                    {event.year}
                  </motion.span>
                  <h3 className="text-2xl font-light text-gray-800 mb-4">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
                
                {/* Center Circle */}
                <div className="md:w-2/12 flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 rounded-full bg-amber-600 flex items-center justify-center text-white font-light text-lg z-10 shadow-lg relative"
                  >
                    <div className="absolute inset-0 rounded-full border-4 border-stone-50"></div>
                    <span className="relative text-sm">{event.year}</span>
                  </motion.div>
                </div>
                
                {/* Image */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative overflow-hidden shadow-xl group cursor-pointer"
                  >
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default StoryTimelineSection