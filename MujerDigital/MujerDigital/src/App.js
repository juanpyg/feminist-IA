import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SimpleFooter from './components/SimpleFooter';
import FeaturesSection from './components/FeaturesSection';
import ImpactSection from './components/ImpactSection';
import CallToActionSection from './components/CallToActionSection';
import Footer from './components/Footer';
import FeministIA from './components/FeministIA';
import CentroInformacionSegura from './components/CentroInformacionSegura';
import './App.css';

function Home() {
  return (
    <div className="app-container">
      <Header />
      <HeroSection />
      <SimpleFooter />
      <FeaturesSection />
      <ImpactSection />
      <CallToActionSection />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feminist-ia" element={<FeministIA />} />
        <Route path="/centro-informacion-segura" element={<CentroInformacionSegura />} />
      </Routes>
    </Router>
  );
}

export default App;

