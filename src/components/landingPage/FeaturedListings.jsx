import React from 'react'
import { motion } from 'framer-motion'

const FeaturedListings = () => {
  const properties = [
    {
      id: 1,
      location: 'VD 1091 COMMUGNY',
      title: 'OUTSTANDING RENOVATED VILLAGE HOUSE',
      description: 'Nestled in the heart of Terre Sainte in the charming village of Commugny, this superb village house built on a plot of 1332sqm enjoys a private and quiet environment...',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
    },
    {
      id: 2,
      location: 'VD 1166 PERROY',
      title: 'BEAUTIFUL WATERFRONT PROPERTY WITH PONTOON AND BEACH',
      description: 'Located on the shores of Lake Geneva at the gates of Rolle, this property is exceptional for its rare and sought-after features...',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80'
    },
    {
      id: 3,
      location: 'GE 1233 VANDOEUVRES',
      title: 'EXCLUSIVITY: BEAUTIFUL FAMILY VILLA WITH SWIMMING POOL',
      description: 'Located in the prime area of Vandoeuvres, this elegant villa is built on plot of about 1996sqm sheltered from all nuisances and prying eyes...',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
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
    <div className="py-20 px-4 bg-stone-50">
      {/* Header */}
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
          FEATURED LISTINGS
        </h2>
        <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-sm md:text-base">
          A doubt about what you are looking for? Let yourself be assisted with some random proposals or contact us directly. We will help you clarify your search and we will send you targeted property suggestions.
        </p>
      </motion.div>

      {/* Properties Grid */}
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {properties.map((property) => (
          <motion.div
            key={property.id}
            variants={cardVariants}
            whileHover={{ y: -10 }}
            className="bg-white overflow-hidden group cursor-pointer"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <motion.img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-xs text-gray-400 tracking-widest mb-3">
                {property.location}
              </p>
              <h3 className="text-lg font-light text-gray-800 mb-4 leading-snug min-h-[60px]">
                {property.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {property.description}
              </p>
              <motion.button
                whileHover={{ x: 5 }}
                className="text-amber-600 text-sm tracking-wider hover:text-amber-700 transition-colors flex items-center gap-2"
              >
                READ MORE 
                <span className="text-xl">→</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* View All Button */}
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-stone-400 hover:bg-stone-500 text-white px-10 py-3 tracking-widest text-sm transition-colors duration-300"
        >
          VIEW ALL FEATURED PROPERTIES
        </motion.button>
      </motion.div>
    </div>
  )
}

export default FeaturedListings