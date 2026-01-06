import React from 'react'
import ProjectsHeroSection from './ProjectsHeroSection'
import ResidentialProjects from './ResidentialProjects'
import CommercialProjects from './CommercialProjects'
import ProjectShowcase from './ProjectShowcase'

const OurProjectsPage = () => {
  return (
   <>
   <ProjectsHeroSection/>
   <ProjectShowcase/>
   <ResidentialProjects/>
   <CommercialProjects/>
   
   </>
  )
}

export default OurProjectsPage