import React from 'react'
import { motion } from 'framer-motion'

const CategoriesSection = () => {
  const categories = [
    {
      id: 1,
      title: 'LUXURY PLACES',
      subtitle: 'Fine properties of Switzerland',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
    },
    {
      id: 2,
      title: 'WATERFRONT',
      subtitle: 'Properties on the lake',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
    },
    {
      id: 3,
      title: 'ALPS',
      subtitle: 'Best ski resorts',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'
    },
    {
      id: 4,
      title: 'HOLIDAY RENTALS',
      subtitle: 'Luxury Lifestyle',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80'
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
    hidden: { 
      opacity: 0, 
      y: 50 
    },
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
    <div className="py-20 px-4 bg-white">
      {/* Header */}
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-4 tracking-wide">
          CATEGORIES
        </h2>
        <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Make your search easier! We have classified our properties to help find directly the properties corresponding to your criteria.
        </p>
      </motion.div>

      {/* Categories Grid */}
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {categories.map((category) => (
          <motion.div
            key={category.id}
            variants={cardVariants}
            whileHover={{ 
              y: -10,
              transition: { duration: 0.3 }
            }}
            className="group relative overflow-hidden cursor-pointer"
          >
            {/* Image Container */}
            <div className="relative h-80 overflow-hidden">
              <motion.img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300"></div>
            </div>

            {/* Text Content */}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 p-6 text-white"
              initial={{ y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-light tracking-widest mb-2">
                {category.title}
              </h3>
              <div className="w-12 h-0.5 bg-amber-600 mb-3"></div>
              <p className="text-sm text-gray-200 font-light">
                {category.subtitle}
              </p>
            </motion.div>

            {/* Hover Border Effect */}
            <motion.div
              className="absolute inset-0 border-2 border-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              initial={{ scale: 0.95 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            ></motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default CategoriesSection