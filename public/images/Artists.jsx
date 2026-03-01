import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const artistsData = [
  {
    name: '4th Grade Felons',
    genre: 'Punk Rap / Anarchist Trap',
    description: 'Youthful rebellion distilled into high-energy anthems. Breaking rules and speakers with a raw, unfiltered punk ethos.',
    image: '/images/artist-4thgradefelons.png',
    logo: null,
    borderColor: 'hover:border-blue-800',
    textColor: 'group-hover:text-blue-400',
    lineColor: 'from-blue-800 to-blue-600',
  },
  {
    name: 'DJ Woods',
    genre: 'West Coast Underground / Turntablism',
    description: "The sonic architect behind the label's signature grit. Blending classic breakbeats with dark, cinematic atmospheres and precision cuts.",
    image: '/images/artist-djwoods.png',
    logo: null,
    borderColor: 'hover:border-amber-800',
    textColor: 'group-hover:text-amber-500',
    lineColor: 'from-amber-800 to-amber-600',
  },
  {
    name: 'Malysin Wonderland',
    genre: 'Industrial / Dark Electronic',
    description: 'A chaotic blend of mechanical rhythms and haunting vocals that explore the surreal corners of the human psyche.',
    image: '/images/artist-malysin-photo.png',
    logo: '/images/artist-malysin.png',
    borderColor: 'hover:border-purple-800',
    textColor: 'group-hover:text-purple-400',
    lineColor: 'from-purple-800 to-pink-700',
  },
  {
    name: 'Raider & Roshi',
    genre: 'Lo-Fi Hip Hop / Jazz Rap Fusion',
    description: 'Smooth, smoky flows over dusty samples. A collaborative duo weaving intricate narratives of street life and late-night introspection.',
    image: '/images/artist-raiderandroshi.jpg',
    logo: '/images/artist-raiderandroshi-logo.png',
    borderColor: 'hover:border-neutral-600',
    textColor: 'group-hover:text-neutral-300',
    lineColor: 'from-neutral-600 to-neutral-400',
  },
  {
    name: 'Show of Force',
    genre: 'Hardcore Rap / Aggressive Phonk',
    description: 'Unapologetic lyricism meets bone-crushing bass. A sonic assault designed to wake the dormant and challenge the status quo.',
    image: '/images/artist-showofforce-singer.jpeg',
    logo: '/images/artist-showofforce-logo.jpeg',
    borderColor: 'hover:border-red-800',
    textColor: 'group-hover:text-red-500',
    lineColor: 'from-red-800 to-red-600',
  },
  {
    name: 'SystemAddikt',
    genre: 'Neurofunk / Dark Drum & Bass',
    description: "High-velocity rhythms meeting dystopian sound design. A cybernetic assault on the senses that rewires the listener's perception of bass music.",
    image: '/images/artist-systemaddikt.png',
    logo: null,
    borderColor: 'hover:border-cyan-800',
    textColor: 'group-hover:text-cyan-400',
    lineColor: 'from-cyan-800 to-blue-700',
  },
];

const ArtistCard = ({ artist, index, isInView }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`group relative bg-neutral-900 border border-neutral-800 ${artist.borderColor} transition-all duration-500 overflow-hidden`}
    >
      <div className="aspect-[4/3] bg-neutral-900 relative overflow-hidden">
        {!imgError ? (
          <img
            src={artist.image}
            alt={artist.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
          />
        ) : (
          <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
            <span className="text-white/20 text-6xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              {artist.name[0]}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-70" />
        {artist.logo && (
          <div className="absolute bottom-3 right-3 w-24 opacity-75 group-hover:opacity-100 transition-opacity duration-300">
            <img
              src={artist.logo}
              alt={`${artist.name} logo`}
              className="w-full h-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,1)]"
            />
          </div>
        )}
      </div>

      <div className="p-6">
        <h3
          className={`text-2xl font-bold text-white mb-2 ${artist.textColor} transition-colors duration-300`}
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}
        >
          {artist.name}
        </h3>
        <p className="text-sm text-amber-700 font-semibold mb-3 uppercase tracking-wider">{artist.genre}</p>
        <p className="text-neutral-400 text-sm leading-relaxed">{artist.description}</p>
      </div>

      <div className={`absolute top-0 left-0 w-1 h-0 bg-gradient-to-b ${artist.lineColor} group-hover:h-full transition-all duration-500`} />
    </motion.div>
  );
};

const Artists = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section id="artists" ref={ref} className="py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-black to-neutral-950/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,0,0,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black mb-16 text-center section-heading-effect"
        >
          <span className="text-white inline-block">OUR</span>{' '}
          <span className="text-amber-700 inline-block">ARTISTS</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {artistsData.map((artist, index) => (
            <ArtistCard key={artist.name} artist={artist} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artists;
