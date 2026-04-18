import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const artistsData = [
  {
    name: '4th Grade Felons',
    genre: 'Punk Rap / Anarchist Trap',
    description: 'Youthful rebellion distilled into high-energy anthems. Breaking rules and speakers with a raw, unfiltered punk ethos.',
    image: '/images/artist-4thgradefelons-photo.png',
    objectPosition: 'center top',
    borderColor: 'hover:border-blue-800',
    textColor: 'group-hover:text-blue-400',
    lineColor: 'from-blue-800 to-blue-600',
  },
  {
    name: 'DJ Woods',
    genre: 'West Coast Underground / Turntablism',
    description: "The sonic architect behind the label's signature grit. Blending classic breakbeats with dark, cinematic atmospheres and precision cuts.",
    image: '/images/artist-djwoods-photo.png',
    objectPosition: 'center top',
    borderColor: 'hover:border-amber-800',
    textColor: 'group-hover:text-amber-500',
    lineColor: 'from-amber-800 to-amber-600',
    release: {
      title: "Tomorrow's Another Day",
      subtitle: 'Debut Single — Out Now',
      href: 'https://too.fm/bx34ljj',
      cta: 'Stream Now',
    },
  },
  {
    name: 'Malysin Wonderland',
    genre: 'Industrial / Dark Electronic',
    description: 'A chaotic blend of mechanical rhythms and haunting vocals that explore the surreal corners of the human psyche.',
    image: '/images/artist-malysin-photo.png',
    objectPosition: 'center center',
    borderColor: 'hover:border-purple-800',
    textColor: 'group-hover:text-purple-400',
    lineColor: 'from-purple-800 to-pink-700',
  },
  {
    name: 'Raider & Roshi',
    genre: 'Lo-Fi Hip Hop / Jazz Rap Fusion',
    description: 'Smooth, smoky flows over dusty samples. A collaborative duo weaving intricate narratives of street life and late-night introspection.',
    image: '/images/artist-raiderandroshi-photo.jpg',
    objectPosition: 'center top',
    borderColor: 'hover:border-neutral-600',
    textColor: 'group-hover:text-neutral-300',
    lineColor: 'from-neutral-600 to-neutral-400',
  },
  {
    name: 'Show of Force',
    genre: 'Hardcore Rap / Aggressive Phonk',
    description: 'Unapologetic lyricism meets bone-crushing bass. A sonic assault designed to wake the dormant and challenge the status quo.',
    image: '/images/artist-showofforce-photo.png',
    objectPosition: 'center center',
    borderColor: 'hover:border-red-800',
    textColor: 'group-hover:text-red-500',
    lineColor: 'from-red-800 to-red-600',
  },
  {
    name: 'SystemAddikt',
    genre: 'Neurofunk / Dark Drum & Bass',
    description: "High-velocity rhythms meeting dystopian sound design. A cybernetic assault on the senses that rewires the listener's perception of bass music.",
    image: '/images/artist-systemaddikt-photo.png',
    objectPosition: 'center top',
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
            style={{ objectPosition: artist.objectPosition || 'center center' }}
            className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
          />
        ) : (
          <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
            <span className="text-white/20 text-6xl font-black" style={{ fontFamily: "'Unbounded', 'Bebas Neue', sans-serif" }}>
              {artist.name[0]}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-70" />
      </div>
      <div className="p-6">
        <h3
          className={`text-2xl font-bold text-white mb-2 ${artist.textColor} transition-colors duration-300`}
          style={{ fontFamily: "'Unbounded', 'Bebas Neue', sans-serif", letterSpacing: '0.04em', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}
        >
          {artist.name}
        </h3>
        <p className="text-sm text-amber-700 font-semibold mb-3 uppercase tracking-wider">{artist.genre}</p>
        <p className="text-neutral-400 text-sm leading-relaxed">{artist.description}</p>

        {artist.release && (
          <div className="mt-5 pt-5 border-t border-neutral-800">
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-amber-600/90 mb-2">
              {artist.release.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className="text-lg text-white"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: '0.04em' }}
              >
                &ldquo;{artist.release.title}&rdquo;
              </span>
              <a
                href={artist.release.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Stream ${artist.name} — ${artist.release.title}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-900 to-amber-800 hover:from-red-800 hover:to-amber-700 text-white border border-amber-600/40 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300"
                style={{ boxShadow: '0 0 20px rgba(220,38,38,0.35)' }}
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {artist.release.cta}
              </a>
            </div>
          </div>
        )}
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
