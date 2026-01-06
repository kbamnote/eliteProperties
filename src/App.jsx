import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import LandingPage from './components/landingPage/LandingPage'
import OurStoryPage from './components/ourStory/OurStoryPage'
import OurImpactPage from './components/ourImpact/OurImpactPage'
import OurProjectsPage from './components/ourProjects/OurProjectsPage'
import PropertiesPage from './components/properties/PropertiesPage'
import EnquirePage from './components/enquirePage/EnquirePage'
import Footer from './components/common/Footer'
import Header from './components/common/Header'


// Scroll to top component
function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/our-impact" element={<OurImpactPage />} />
          <Route path="/our-projects" element={<OurProjectsPage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/enquire" element={<EnquirePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
