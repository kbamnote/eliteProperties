import React from 'react'
import { motion } from 'framer-motion'

const QualitySection = () => {
  return (
    <div className="relative w-full">
      {/* Hero Image Section */}
      <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80"
          alt="Luxury property view"
          className="w-full h-full object-cover"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-stone-100"></div>
      </div>

      {/* Content Section */}
      <div className="relative -mt-32 pb-20 px-4">
        <motion.div 
          className="max-w-4xl mx-auto bg-stone-50 shadow-lg p-8 md:p-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Main Heading */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-stone-400 tracking-wide leading-tight">
              WE PROVIDE UNRIVALLED QUALITY
              <br />
              FOR MORE THAN 15 YEARS
            </h2>
          </motion.div>

          {/* Description Text */}
          <motion.p
            className="text-center text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Since its creation in 2006, Luxury Poses has developed an unrivalled portfolio of luxury properties on the Lake Geneva and Alps. The experience of our agents guarantees you an optimal showcase for your property, our marketing provides the most effective visibility. Our expertise allows any buyer to benefit from the best offer and the best advice, making your research a unique experience.
          </motion.p>

          {/* Disclaimer Text */}
          <motion.p
            className="text-center text-stone-400 text-xs tracking-wider mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            FOR CONFIDENTIALITY REASONS, 30 TO 40% OF OUR PROPERTIES ARE NOT LISTED ON THIS WEBSITE. PLEASE CALL US FOR MORE INFORMATION.
          </motion.p>

          {/* Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-stone-400 hover:bg-stone-500 text-white px-12 py-3 tracking-widest text-sm transition-colors duration-300"
            >
              ABOUT US
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default QualitySection