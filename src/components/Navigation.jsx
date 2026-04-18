import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Artists', href: '#artists' },
  { label: 'Media', href: '#media' },
  { label: 'Contact', href: '#contact' },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isOpen = mobileOpen;

  return (
    <React.Fragment>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className={scrolled ? 'fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-neutral-800/60' : 'fixed top-0 left-0 right-0 z-50 bg-transparent'}
      >
        <div className={`max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between transition-[height] duration-300 ${scrolled ? 'h-16 md:h-20' : 'h-20 md:h-24'}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3" aria-label="DarkWoods Media Group — home">
            {/* Text brand mark at small sizes (logo detail gets lost) */}
            <span
              className="md:hidden brand-mark text-2xl"
            >
              DarkWoods
            </span>
            {/* Full logo at md and up */}
            <img
              src="/images/logo-darkwoods.png"
              alt="DarkWoods Media Group"
              className={`hidden md:block w-auto object-contain transition-[height] duration-300 ${scrolled ? 'h-12' : 'h-16'}`}
            />
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button key={link.href} onClick={() => handleNavClick(link.href)}
                className={activeSection === link.href.replace('#','') ? 'text-red-700 text-sm font-semibold tracking-widest uppercase' : 'text-neutral-400 hover:text-white text-sm font-semibold tracking-widest uppercase'}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <button onClick={() => setMobileOpen(prev => !prev)} className="md:hidden text-neutral-400 hover:text-white p-1">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>
      <AnimatePresence>
        {isOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/97 backdrop-blur-lg flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.button key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }} onClick={() => handleNavClick(link.href)}
                  className="text-4xl font-black text-neutral-300 hover:text-red-700"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </React.Fragment>
  );
};

export default Navigation;