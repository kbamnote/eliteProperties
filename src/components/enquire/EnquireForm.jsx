import React, { useState } from 'react'

const EnquireForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyInterest: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your enquiry! Our team will contact you shortly.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyInterest: '',
      message: ''
    })
  }

  return (
    <div className="py-24 bg-stone-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-stone-50 shadow-xl overflow-hidden">
          <div className="md:flex">
            
            {/* Left Info Section */}
            <div className="md:w-1/2 bg-amber-600 text-black p-12">
              <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-6">
                GET IN TOUCH
              </h2>

              <p className="text-sm md:text-base leading-relaxed mb-10 text-black">
                Our experts are available to guide you through exclusive properties
                and confidential opportunities.
              </p>

              <div className="space-y-6 text-sm tracking-wide text-black">
                <div>
                  <p className="uppercase text-black text-xs mb-1">Phone</p>
                  <p>+91 98765 43210</p>
                </div>

                <div>
                  <p className="uppercase text-black text-xs mb-1">Email</p>
                  <p>info@eliteproperties.com</p>
                </div>

                <div>
                  <p className="uppercase text-black text-xs mb-1">Office</p>
                  <p>Mumbai, India</p>
                </div>
              </div>
            </div>

            {/* Right Form Section */}
            <div className="md:w-1/2 p-12">
              <h2 className="text-3xl md:text-4xl font-light tracking-wide text-stone-400 mb-10">
                SEND A MESSAGE
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Full Name"
                  className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-500 text-gray-700"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-500 text-gray-700"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-500 text-gray-700"
                />

                <select
                  name="propertyInterest"
                  value={formData.propertyInterest}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-500 text-gray-700"
                >
                  <option value="">Property Interest</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="villa">Villa</option>
                  <option value="apartment">Apartment</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="office">Office Space</option>
                </select>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Your message"
                  className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-500 text-gray-700 resize-none"
                />

                <button
                  type="submit"
                  className="mt-10 bg-stone-400 hover:bg-stone-500 text-white px-12 py-3 tracking-widest text-sm transition-colors duration-300"
                >
                  SUBMIT ENQUIRY
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default EnquireForm
