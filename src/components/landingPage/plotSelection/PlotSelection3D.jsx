import React, { useState, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

// Sample plot data
const plotData = [
  { plotId: 1, plotNumber: 'A1', x: -4, z: 3, width: 1.5, depth: 1.2, area: 1200, price: 8500000, status: 'available' },
  { plotId: 2, plotNumber: 'A2', x: -2, z: 3, width: 1.5, depth: 1.2, area: 1100, price: 7800000, status: 'sold' },
  { plotId: 3, plotNumber: 'A3', x: 0, z: 3, width: 1.5, depth: 1.2, area: 1300, price: 9200000, status: 'hold' },
  { plotId: 4, plotNumber: 'A4', x: 2, z: 3, width: 1.5, depth: 1.2, area: 1250, price: 8900000, status: 'available' },
  { plotId: 5, plotNumber: 'A5', x: 4, z: 3, width: 1.5, depth: 1.2, area: 1150, price: 8100000, status: 'available' },
  
  { plotId: 6, plotNumber: 'B1', x: -4, z: 1, width: 1.5, depth: 1.2, area: 1400, price: 9900000, status: 'available' },
  { plotId: 7, plotNumber: 'B2', x: -2, z: 1, width: 1.5, depth: 1.2, area: 1350, price: 9500000, status: 'available' },
  { plotId: 8, plotNumber: 'B3', x: 0, z: 1, width: 1.5, depth: 1.2, area: 1500, price: 10500000, status: 'sold' },
  { plotId: 9, plotNumber: 'B4', x: 2, z: 1, width: 1.5, depth: 1.2, area: 1450, price: 10200000, status: 'hold' },
  { plotId: 10, plotNumber: 'B5', x: 4, z: 1, width: 1.5, depth: 1.2, area: 1300, price: 9200000, status: 'available' },
  
  { plotId: 11, plotNumber: 'C1', x: -4, z: -1, width: 1.5, depth: 1.2, area: 1600, price: 11300000, status: 'available' },
  { plotId: 12, plotNumber: 'C2', x: -2, z: -1, width: 1.5, depth: 1.2, area: 1550, price: 10900000, status: 'available' },
  { plotId: 13, plotNumber: 'C3', x: 0, z: -1, width: 1.5, depth: 1.2, area: 1700, price: 12000000, status: 'available' },
  { plotId: 14, plotNumber: 'C4', x: 2, z: -1, width: 1.5, depth: 1.2, area: 1650, price: 11600000, status: 'sold' },
  { plotId: 15, plotNumber: 'C5', x: 4, z: -1, width: 1.5, depth: 1.2, area: 1500, price: 10500000, status: 'available' },
  
  { plotId: 16, plotNumber: 'D1', x: -4, z: -3, width: 1.5, depth: 1.2, area: 1800, price: 12700000, status: 'hold' },
  { plotId: 17, plotNumber: 'D2', x: -2, z: -3, width: 1.5, depth: 1.2, area: 1750, price: 12300000, status: 'available' },
  { plotId: 18, plotNumber: 'D3', x: 0, z: -3, width: 1.5, depth: 1.2, area: 1900, price: 13400000, status: 'available' },
  { plotId: 19, plotNumber: 'D4', x: 2, z: -3, width: 1.5, depth: 1.2, area: 1850, price: 13000000, status: 'available' },
  { plotId: 20, plotNumber: 'D5', x: 4, z: -3, width: 1.5, depth: 1.2, area: 1700, price: 12000000, status: 'sold' },
];

// Status colors
const statusColors = {
  available: '#22c55e', // Green
  sold: '#ef4444',      // Red
  hold: '#eab308'       // Yellow
};

// Road component
const Road = ({ position, width, depth }) => {
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={[width, 0.1, depth]} />
      <meshStandardMaterial color="#6b7280" roughness={0.8} metalness={0.2} />
    </mesh>
  );
};

// Open space component
const OpenSpace = ({ position, width, depth }) => {
  return (
    <mesh position={position} receiveShadow>
      <boxGeometry args={[width, 0.1, depth]} />
      <meshStandardMaterial color="#22c55e" roughness={0.9} metalness={0.1} />
    </mesh>
  );
};

// Plot component
const Plot = ({ plot, onHover, onUnhover, onClick }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [color, setColor] = useState(statusColors[plot.status]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(hovered ? 1.05 : 1);
    }
  });

  return (
    <group position={[plot.x, 0, plot.z]}>
      <mesh
        ref={meshRef}
        onClick={() => onClick(plot)}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          setColor('#ffffff');
          onHover(plot);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          setColor(statusColors[plot.status]);
          onUnhover();
        }}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[plot.width, 0.4, plot.depth]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.7} 
          metalness={0.3} 
          transparent
          opacity={0.9}
        />
      </mesh>
      <Text
        position={[0, 0.45, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {plot.plotNumber}
      </Text>
    </group>
  );
};

// Tooltip component
const Tooltip = ({ plot, mousePosition }) => {
  if (!plot) return null;

  return (
    <Html
      position={[mousePosition.x, mousePosition.y + 1, mousePosition.z]}
      center
      distanceFactor={5}
    >
      <div className="bg-black bg-opacity-75 text-white p-2 rounded text-sm pointer-events-none">
        <div>Plot: {plot.plotNumber}</div>
        <div>Area: {plot.area} sq ft</div>
      </div>
    </Html>
  );
};

// Modal component
const PlotModal = ({ plot, onClose }) => {
  if (!plot) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-96 overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Plot Details</h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-600">Plot Number:</span>
            <span className="text-gray-800">{plot.plotNumber}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-600">Area:</span>
            <span className="text-gray-800">{plot.area} sq ft</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-600">Price:</span>
            <span className="text-gray-800">₹{plot.price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-600">Status:</span>
            <span 
              className={`px-2 py-1 rounded text-white text-sm ${
                plot.status === 'available' ? 'bg-green-500' :
                plot.status === 'sold' ? 'bg-red-500' : 'bg-yellow-500'
              }`}
            >
              {plot.status.charAt(0).toUpperCase() + plot.status.slice(1)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-600">Plot ID:</span>
            <span className="text-gray-800">{plot.plotId}</span>
          </div>
        </div>
        
        <div className="mt-6">
          <button 
            onClick={onClose}
            className="w-full bg-amber-600 text-black py-2 px-4 rounded hover:bg-amber-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Scene component
const PlotScene = () => {
  const [hoveredPlot, setHoveredPlot] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0, z: 0 });
  const [selectedPlot, setSelectedPlot] = useState(null);

  const roads = useMemo(() => [
    { position: [0, 0.05, 0], width: 12, depth: 0.5 }, // Horizontal road
    { position: [0, 0.05, 2], width: 12, depth: 0.5 }, // Upper horizontal road
    { position: [0, 0.05, -2], width: 12, depth: 0.5 }, // Lower horizontal road
    { position: [-3, 0.05, 0], width: 0.5, depth: 8 }, // Vertical road 1
    { position: [3, 0.05, 0], width: 0.5, depth: 8 }, // Vertical road 2
  ], []);

  const openSpaces = useMemo(() => [
    { position: [-5, 0.1, 4], width: 1, depth: 1 }, // Top-left corner
    { position: [5, 0.1, 4], width: 1, depth: 1 },  // Top-right corner
    { position: [-5, 0.1, -4], width: 1, depth: 1 }, // Bottom-left corner
    { position: [5, 0.1, -4], width: 1, depth: 1 }, // Bottom-right corner
  ], []);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[15, 15]} />
        <meshStandardMaterial color="#f3f4f6" roughness={0.8} metalness={0.2} />
      </mesh>
      
      {/* Roads */}
      {roads.map((road, index) => (
        <Road key={index} position={road.position} width={road.width} depth={road.depth} />
      ))}
      
      {/* Open Spaces */}
      {openSpaces.map((space, index) => (
        <OpenSpace key={index} position={space.position} width={space.width} depth={space.depth} />
      ))}
      
      {/* Plots */}
      {plotData.map((plot) => (
        <Plot
          key={plot.plotId}
          plot={plot}
          onHover={(plot) => {
            setHoveredPlot(plot);
            setMousePosition({ x: plot.x, y: 0.5, z: plot.z });
          }}
          onUnhover={() => setHoveredPlot(null)}
          onClick={(plot) => setSelectedPlot(plot)}
        />
      ))}
      
      {/* Tooltip */}
      {hoveredPlot && <Tooltip plot={hoveredPlot} mousePosition={mousePosition} />}
      
      {/* Camera Controls */}
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
};

// Main component
const PlotSelection3D = () => {
  const [selectedPlot, setSelectedPlot] = useState(null);

  const closePlotModal = () => {
    setSelectedPlot(null);
  };

  return (
    <div className="w-full h-96 md:h-[600px] bg-gray-100 rounded-xl overflow-hidden shadow-lg">
      <Canvas
        camera={{ position: [0, 8, 8], fov: 50 }}
        shadows
        style={{ background: 'linear-gradient(to bottom, #87CEEB, #E0F6FF)' }}
      >
        <PlotScene />
      </Canvas>
      
      {selectedPlot && (
        <PlotModal plot={selectedPlot} onClose={closePlotModal} />
      )}
    </div>
  );
};

export default PlotSelection3D;