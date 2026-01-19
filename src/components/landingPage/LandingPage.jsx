import React from 'react'
import HeroSection from './HeroSection'
import CategoriesSection from './CategoriesSection'
import AgentsSection from './AgentsSection'
import FeaturedListings from './FeaturedListings'
import QualitySection from './QualitySection'
import PlotSelectionContainer from './plotSelection/PlotSelectionContainer'
    

const LandingPage = () => {
  return (
   <>
   <HeroSection/>
   <CategoriesSection/>
   <AgentsSection/>
   <FeaturedListings/>
   <PlotSelectionContainer/>
   <QualitySection/>
   </>
  )
}

export default LandingPage
