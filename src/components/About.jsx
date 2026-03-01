import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const About = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="about" ref={ref} className="py-24 px-4 bg-neutral-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-12 text-center section-heading-effect">
            <span className="text-red-800 inline-block">ABOUT</span>{' '}
            <span className="text-white inline-block">US</span>
          </h2>
          <div className="space-y-6 text-neutral-300 text-lg leading-relaxed">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
            >
              DarkWoods Media Group is more than just a label—we're a creative collective pushing the boundaries of underground music and visual arts. Born from the shadows of conventional entertainment, we provide a platform for artists who dare to be different.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
            >
              Our mission is to champion authentic voices in an industry dominated by formulas and trends. We believe in the power of raw, unfiltered creativity and the artists who refuse to compromise their vision.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
            >
              From gritty hip-hop to experimental soundscapes, from cinematic visuals to bold graphic design, DarkWoods is where art meets rebellion. We don't just release music—we cultivate movements.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
