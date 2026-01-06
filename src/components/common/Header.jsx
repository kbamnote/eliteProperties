import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'OUR STORY', path: '/our-story' },
    { name: 'OUR IMPACT', path: '/our-impact' },
    { 
      name: 'OUR PROJECTS', 
      path: '/our-projects'
    },
    { name: 'PROPERTIES', path: '/properties' },
    
  ]

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          
          {/* Left: Menu + Logo */}
          <div className="flex items-center gap-6">
            {/* Hamburger Menu */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex flex-col gap-1.5 lg:hidden"
            >
              <span className="w-6 h-0.5 bg-amber-600"></span>
              <span className="w-6 h-0.5 bg-amber-600"></span>
              <span className="w-6 h-0.5 bg-amber-600"></span>
            </motion.button>

            {/* Logo */}
            <Link 
              to="/"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full border-2 border-amber-600 flex items-center justify-center">
                <span className="text-amber-600 text-xl font-serif">EP</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-2xl font-light tracking-[0.3em] text-amber-600">ELITE</h1>
                <p className="text-[8px] text-gray-400 tracking-widest">PROPERTIES OF INDIA</p>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <div key={index} className="relative group">
                <Link
                  to={link.path}
                  whileHover={{ y: -2 }}
                  className="text-white text-sm tracking-wider hover:text-amber-600 transition-colors flex items-center gap-1"
                >
                  {link.name}
                </Link>


              </div>
            ))}
          </nav>

          {/* Right: Enquire + Chat */}
          <div className="flex items-center gap-4">
            <Link
              to="/enquire"
              className="flex items-center gap-2 text-white text-sm tracking-wider hover:text-amber-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <span className="hidden md:inline">ENQUIRE</span>
            </Link>

            <a
              href="https://wa.me/9730893320"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-amber-600 text-black px-4 py-2 text-sm tracking-wider hover:bg-amber-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="hidden md:inline">CHAT</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pt-4 border-t border-gray-800"
          >
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="block py-3 text-white text-sm tracking-wider hover:text-amber-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}

export default Header