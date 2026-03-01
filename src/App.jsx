import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Artists from './components/Artists';
import Media from './components/Media';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/textEffects.css';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <About />
      <Artists />
      <Media />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
