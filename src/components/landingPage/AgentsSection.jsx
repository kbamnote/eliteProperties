import React from 'react'
import { motion } from 'framer-motion'

const AgentsSection = () => {
  const agents = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
      top: '0',
      left: '0'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      top: '120px',
      left: '0'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      top: '0',
      left: '140px'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      top: '140px',
      left: '140px'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80',
      top: '-20px',
      left: '280px'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
      top: '120px',
      left: '280px'
    }
  ]

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  }

  const textVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="py-20 px-4 bg-stone-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Agent Images */}
          <motion.div 
            className="relative h-96 lg:h-[500px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              {agents.map((agent, index) => (
                <motion.div
                  key={agent.id}
                  custom={index}
                  variants={imageVariants}
                  whileHover={{ 
                    scale: 1.05, 
                    zIndex: 10,
                    transition: { duration: 0.3 }
                  }}
                  className="absolute w-32 h-40 md:w-40 md:h-48 overflow-hidden shadow-lg cursor-pointer"
                  style={{
                    top: agent.top,
                    left: agent.left,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <img
                    src={agent.image}
                    alt={`Agent ${agent.id}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Text Content */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-700 tracking-wide mb-4">
                OUR AGENTS ACROSS INDIA !
              </h2>
              <div className="w-16 h-0.5 bg-amber-600 mb-6"></div>
            </div>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Meet the team! We are all experts in our field. With different professional backgrounds such as consulting, finance, events, relocation or real estate development, we also all have a solid experience of real estate transactions to assist you in the sale of your property or in your research. All this with an exceptional customer service.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-stone-400 hover:bg-stone-500 text-white px-8 py-3 tracking-widest text-sm transition-colors duration-300"
            >
              OUR AGENTS
            </motion.button>
          </motion.div>

        </div>
      </div>
    </div>
  )
}

export default AgentsSection