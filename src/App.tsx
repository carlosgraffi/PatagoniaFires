import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import FireBrigadesApp from './components/FireBrigadesApp'
import { FamiliesPage } from './components/FamiliesPage'
import BrowserDetector from './components/BrowserDetector'
import LandingPage from './components/LandingPage'
import BahiaBlancaPage from './components/BahiaBlancaPage'

// Domain-based router component
const DomainRouter = () => {
  const [currentDomain, setCurrentDomain] = useState<string>('');

  useEffect(() => {
    // Get current hostname
    const hostname = window.location.hostname;
    console.log('Current hostname detected:', hostname);
    setCurrentDomain(hostname);
  }, []);

  // ayudapatagonia.ar -> redirects to patagonia page
  if (currentDomain === 'ayudapatagonia.ar' || currentDomain === 'www.ayudapatagonia.ar') {
    return (
      <Routes>
        <Route path="/" element={
          <>
            <FireBrigadesApp />
            <BrowserDetector />
          </>
        } />
        <Route path="/familias" element={<FamiliesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  // For comoayud.ar or any other domain, show full site with landing page
  return (
    <Routes>
      {/* Landing page */}
      <Route path="/" element={<LandingPage />} />

      {/* Disaster-specific routes */}
      <Route path="/patagonia" element={
        <>
          <FireBrigadesApp />
          <BrowserDetector />
        </>
      } />
      <Route path="/patagonia/familias" element={<FamiliesPage />} />
      <Route path="/corrientes" element={<FireBrigadesApp />} />
      <Route path="/bahia-blanca" element={<BahiaBlancaPage />} />

      {/* Compatibility with old routes - redirect to new structure */}
      <Route path="/familias" element={<Navigate to="/patagonia/familias" replace />} />

      {/* Catch-all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <div className="bg-gray-50">
        <DomainRouter />
      </div>
    </Router>
  )
}

export default App