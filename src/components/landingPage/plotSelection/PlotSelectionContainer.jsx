import React, { useState } from 'react';
import PlotSelection3D from './PlotSelection3D';

const PlotSelectionContainer = () => {
  const [showPlotSelector, setShowPlotSelector] = useState(false);

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Interactive <span className="text-amber-600">Plot Selection</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our residential project layout and select your preferred plot in 3D
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center">
          <div className="lg:w-1/2">
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Project Features</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-green-600 mr-3">✓</span>
                  <span className="text-gray-700">Premium residential plots with modern amenities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-3">✓</span>
                  <span className="text-gray-700">Strategic location with excellent connectivity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-3">✓</span>
                  <span className="text-gray-700">Well-planned infrastructure with wide roads</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-3">✓</span>
                  <span className="text-gray-700">Green spaces and recreational areas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-3">✓</span>
                  <span className="text-gray-700">Secure and gated community</span>
                </li>
              </ul>
              
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Plot Status Legend</h4>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 mr-2"></div>
                    <span className="text-sm text-gray-700">Available</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-500 mr-2"></div>
                    <span className="text-sm text-gray-700">Sold</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-yellow-500 mr-2"></div>
                    <span className="text-sm text-gray-700">On Hold</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setShowPlotSelector(!showPlotSelector)}
                className="mt-8 w-full bg-amber-600 text-black py-3 px-6 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
              >
                {showPlotSelector ? 'Hide Plot Selector' : 'View Interactive Plot Map'}
              </button>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            {showPlotSelector && <PlotSelection3D />}
            {!showPlotSelector && (
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-12 text-center border-2 border-dashed border-amber-300">
                <div className="text-amber-600 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Interactive 3D Plot Map</h3>
                <p className="text-gray-600 mb-6">
                  Click the button to explore our project layout in 3D and select your preferred plot
                </p>
                <button 
                  onClick={() => setShowPlotSelector(true)}
                  className="inline-flex items-center bg-amber-600 text-black py-2 px-6 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
                >
                  Show Plot Map
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 110 5H9V10z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlotSelectionContainer;