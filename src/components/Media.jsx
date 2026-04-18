import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const mediaData = [
  { title: '4th Grade Felons - "Recess is Over"', type: 'Music Video', description: 'Raw energy meets anarchic visuals' },
  { title: 'DJ Woods - "Dark Frequencies"', type: 'Visualizer', description: 'Cinematic soundscapes from the underground' },
  { title: 'Malysin Wonderland - "Void"', type: 'Music Video', description: 'Industrial darkness meets haunting vocals' },
  { title: 'Show of Force - "EST. 1993"', type: 'Music Video', description: 'Unapologetic lyricism and bone-crushing bass' },
];

const Media = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section id="media" ref={ref} className="py-24 px-4 bg-neutral-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black mb-16 text-center section-heading-effect"
        >
          <span className="text-red-800 inline-block">MEDIA</span>{' '}
          <span className="text-white inline-block">GALLERY</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mediaData.map((media, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative bg-black border border-neutral-800 hover:border-amber-700 transition-all duration-500 overflow-hidden cursor-pointer"
            >
              <div className="aspect-video bg-gradient-to-br from-neutral-900 to-black relative overflow-hidden">
                <img
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  alt={`${media.title} thumbnail`}
                  src="https://images.unsplash.com/photo-1686061594212-8904e38bc1f2"
                />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="px-5 py-2.5 border border-amber-500/60 bg-black/60 backdrop-blur-sm"
                    style={{ boxShadow: '0 0 30px rgba(220,38,38,0.35)' }}
                  >
                    <span
                      className="text-amber-400 text-xs md:text-sm font-bold uppercase tracking-[0.35em]"
                      style={{ fontFamily: "'Unbounded', 'Bebas Neue', sans-serif" }}
                    >
                      In Production
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-gradient-to-t from-black to-neutral-950">
                <span className="text-xs text-amber-700 font-bold uppercase tracking-wider">{media.type}</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-2 group-hover:text-red-800 transition-colors duration-300"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.04em' }}>
                  {media.title}
                </h3>
                <p className="text-neutral-400 text-sm">{media.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;
