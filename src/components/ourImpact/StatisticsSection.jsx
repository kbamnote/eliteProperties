import React from 'react'
import { motion } from 'framer-motion'

const StatisticsSection = () => {
  const stats = [
    {
      number: "10K+",
      label: "Trees Planted",
      description: "Through our sustainable development projects",
      icon: "🌳"
    },
    {
      number: "50+",
      label: "Communities Impacted",
      description: "Supporting local development and growth",
      icon: "🏘️"
    },
    {
      number: "95%",
      label: "Client Satisfaction",
      description: "Based on our customer feedback surveys",
      icon: "⭐"
    },
    {
      number: "25+",
      label: "Years Experience",
      description: "In responsible and sustainable development",
      icon: "🏆"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const counterVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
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
            Our <span className="text-amber-600">Impact</span> by Numbers
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Measurable results of our commitment to sustainable and responsible real estate development
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -15, scale: 1.05 }}
              className="text-center group"
            >
              <div className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600 opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="text-5xl mb-4"
                >
                  {stat.icon}
                </motion.div>

                {/* Number */}
                <motion.div
                  variants={counterVariants}
                  className="text-5xl md:text-6xl font-light text-amber-600 mb-4 group-hover:scale-110 transition-transform duration-300"
                >
                  {stat.number}
                </motion.div>

                {/* Label */}
                <h3 className="text-xl font-light text-gray-800 mb-3 tracking-wide group-hover:text-amber-600 transition-colors duration-300">
                  {stat.label}
                </h3>

                {/* Divider */}
                <div className="w-12 h-0.5 bg-amber-600 mx-auto mb-4 group-hover:w-20 transition-all duration-300"></div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {stat.description}
                </p>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        
      </div>
    </div>
  )
}

export default StatisticsSection