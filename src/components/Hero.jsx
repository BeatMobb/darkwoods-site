import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const bubbles = [];
    const container = containerRef.current;
    if (container) {
      const existing = container.querySelectorAll('.champagne-bubble');
      existing.forEach(b => b.remove());
      for (let i = 0; i < 40; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'champagne-bubble';
        const size = Math.random() * 10 + 4;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.position = 'absolute';
        bubble.style.bottom = '-20px';
        bubble.style.borderRadius = '50%';
        bubble.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,223,186,0.4) 60%, rgba(255,255,255,0.1) 100%)';
        bubble.style.animationDuration = `${Math.random() * 15 + 10}s`;
        bubble.style.animationDelay = `${Math.random() * 15}s`;
        bubble.style.animation = `bubbleFloat ${Math.random() * 15 + 10}s ${Math.random() * 15}s linear infinite`;
        container.appendChild(bubble);
        bubbles.push(bubble);
      }
    }
    return () => { bubbles.forEach(b => b.remove()); };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120vh] -top-[10vh]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1595685158685-fb5af179a881)',
            filter: 'blur(3px) brightness(0.4) contrast(1.2)',
          }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,0,0,0.25),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(184,134,11,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(0,0,0,0.8)_100%)]" />
      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute inset-0 bg-red-900/20 blur-[60px] rounded-full z-[-1]" />
          <h1 className="text-6xl md:text-8xl lg:text-9xl mb-6 hero-text-effect">
            <span className="block">DARKWOODS</span>
            <span className="block mt-2 text-5xl md:text-7xl lg:text-8xl">MEDIA GROUP</span>
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="text-xl md:text-2xl text-neutral-200 font-light tracking-wide mt-8"
          style={{ fontFamily: "'Bebas Neue', sans-serif", textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        >
          Independent Label & Creative Collective
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
          className="mt-8 h-px w-32 mx-auto bg-gradient-to-r from-transparent via-amber-500 to-transparent"
          style={{ boxShadow: '0 0 20px rgba(255,215,0,0.6)' }}
        />

        {/* Debut release embed — DJ Woods "Tomorrow's Another Day" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
          className="mt-12 flex flex-col items-center gap-4 w-full"
        >
          <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-amber-600/90">
            New Release — DJ Woods &middot; Tomorrow&rsquo;s Another Day
          </p>
          <div className="w-full max-w-sm rounded-lg overflow-hidden border border-neutral-800"
               style={{ boxShadow: '0 0 40px rgba(220,38,38,0.3), 0 0 80px rgba(0,0,0,0.8)' }}>
            <iframe
              src="https://too.fm/bx34ljj"
              width="100%"
              height="2600"
              frameBorder="0"
              allow="autoplay"
              title="DJ Woods - Tomorrow's Another Day - Pre-Save"
              style={{ display: 'block', background: '#000', marginTop: '-350px' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
