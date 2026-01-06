import React from 'react'
import { motion } from 'framer-motion'

const MissionSection = () => {
  const values = [
    {
      number: "1",
      title: "Excellence",
      description: "Delivering exceptional service in every interaction with unwavering commitment to quality"
    },
    {
      number: "2",
      title: "Integrity",
      description: "Maintaining the highest standards of honesty and transparency in all our dealings"
    },
    {
      number: "3",
      title: "Innovation",
      description: "Embracing new technologies and methods to enhance the client experience"
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
          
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
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80"
                alt="Elite Properties Mission"
                className="w-full h-[500px] object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Overlay Text */}
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl font-light mb-2">Building Dreams</h3>
                <p className="text-sm text-gray-200">Creating Lasting Value</p>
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
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl font-light text-gray-700 mb-4 tracking-wide">
                Our <span className="text-amber-600">Mission</span>
              </h2>
              <div className="w-16 h-0.5 bg-amber-600 mb-6"></div>
            </div>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Elite Properties, we are committed to connecting discerning clients with exceptional properties that reflect their lifestyle and values. Our mission is to provide unparalleled service in the luxury real estate market across India.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We believe that the perfect property is more than just a transaction—it's a gateway to a new chapter in life. Our dedicated team works tirelessly to ensure every client's journey is seamless, transparent, and successful.
            </p>
            
            {/* Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center text-white font-light text-xl flex-shrink-0 shadow-lg group-hover:shadow-xl"
                  >
                    {value.number}
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-light text-gray-800 mb-2 group-hover:text-amber-600 transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default MissionSection