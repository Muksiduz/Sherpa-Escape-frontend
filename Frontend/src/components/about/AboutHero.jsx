import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import Breadcrumb from '../shared/Breadcrumb';

const fallbackHeroImage =
  'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=85';

export const AboutHero = ({ data }) => {
  if (!data) return null;

  const {
    breadcrumbLabel = 'About Us',
    badge,
    mainHeading,
    subheading,
    heroImage,
    heroCaption,
    paragraphs = [],
    stats = [],
  } = data;

  const [imgSrc, setImgSrc] = useState(heroImage || fallbackHeroImage);

  return (
    <section className="relative overflow-hidden bg-[#07111c] text-white border-b border-white/10">
      {/* Background atmospheric imagery */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={imgSrc}
          alt={mainHeading || 'Sherpa Escapes'}
          onError={() => setImgSrc(fallbackHeroImage)}
          className="w-full h-full object-cover object-center opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07111c] via-[#07111c]/85 to-[#07111c]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-transparent to-[#07111c]/70" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-teal-900/15 blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 0.7px, transparent 0.7px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="absolute top-0 left-0 w-36 h-[2px] bg-cyan-400" />

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-20 sm:pb-28">
        <div className="mb-10">
          <Breadcrumb items={[{ name: breadcrumbLabel }]} theme="dark" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left Column: Monumental Title & Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            {subheading && (
              <div className="flex items-center gap-4">
                <span className="w-9 h-px bg-cyan-400" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-[0.35em] uppercase text-cyan-300">
                  {subheading}
                </span>
              </div>
            )}

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[92px] font-semibold uppercase tracking-[-0.055em] leading-[0.94] text-white">
              {mainHeading}
            </h1>

            <div className="space-y-4 pt-2 max-w-2xl text-sm sm:text-base lg:text-lg text-white/70 leading-relaxed">
              {paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Badge & Stats Strip */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="lg:col-span-4 space-y-8"
          >
            {badge && (
              <div className="inline-flex items-center gap-2.5 px-4 py-2 border border-cyan-400/35 bg-cyan-950/40 text-cyan-300 text-[10px] font-semibold uppercase tracking-[0.25em]">
                <Compass className="w-3.5 h-3.5" />
                <span>{badge}</span>
              </div>
            )}

            {stats.length > 0 && (
              <div className="border-l border-cyan-400/50 pl-6 space-y-6">
                {stats.map((stat, idx) => (
                  <div key={idx}>
                    <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white block">
                      {stat.value}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 block mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {heroCaption && (
              <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 pt-2">
                {heroCaption}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
