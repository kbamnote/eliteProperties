import React from 'react'
import { motion } from 'framer-motion'

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Rajesh Sharma",
      position: "Founder & CEO",
      description: "Visionary leader with over 20 years in luxury real estate development across India.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
    },
    {
      name: "Priya Kapoor",
      position: "Chief Operating Officer",
      description: "Operations expert focused on delivering exceptional client experiences and excellence.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
    },
    {
      name: "Arjun Mehta",
      position: "Head of Sales",
      description: "Sales strategist with a proven track record in high-end property transactions.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
    },
    {
      name: "Ananya Singh",
      position: "Marketing Director",
      description: "Brand builder with expertise in luxury property marketing and digital promotion.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80"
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
            Meet Our <span className="text-amber-600">Leadership</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            The dedicated team behind Elite Properties' success and continued growth
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="text-center group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-96 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <button className="bg-white text-amber-600 px-6 py-3 font-light tracking-wider hover:bg-amber-600 hover:text-white transition-all duration-300 border-2 border-white">
                      VIEW PROFILE
                    </button>
                  </motion.div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-xl font-light text-gray-800 mb-2 tracking-wide">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-light mb-3 text-sm tracking-widest uppercase">
                  {member.position}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed px-2">
                  {member.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

       
      </div>
    </div>
  )
}

export default TeamSection