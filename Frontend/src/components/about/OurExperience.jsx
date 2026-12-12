import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mountain, ArrowUpRight } from 'lucide-react';

const defaultFallback =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85';

const MilestoneCard = ({ milestone, index, tagPrefix, footerLabel }) => {
  const [imageSrc, setImageSrc] = useState(milestone.image || defaultFallback);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-[#18232b] text-white overflow-hidden border border-[#18232b]/15 flex flex-col"
    >
      {milestone.image && (
        <div className="relative aspect-[4/3] overflow-hidden bg-[#101820]">
          <img
            src={imageSrc}
            alt={milestone.title}
            onError={() => setImageSrc(defaultFallback)}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/20 to-transparent" />

          <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
            <span className="px-3 py-1.5 backdrop-blur-md bg-black/35 border border-white/15 text-[9px] font-mono tracking-[0.22em] uppercase text-white/90">
              {tagPrefix} / {String(index + 1).padStart(2, '0')}
            </span>
            <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/80 group-hover:bg-teal-300 group-hover:text-[#101820] group-hover:border-teal-300 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-teal-300">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{milestone.location}</span>
          </div>
        </div>
      )}

      <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div>
          {milestone.stats && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-teal-300 block mb-3">
              {milestone.stats}
            </span>
          )}
          <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] leading-tight text-white group-hover:text-teal-300 transition-colors">
            {milestone.title}
          </h3>
          <p className="text-sm text-white/65 mt-4 leading-relaxed">
            {milestone.description}
          </p>
        </div>

        <div className="pt-5 border-t border-white/15 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
          <span className="flex items-center gap-2">
            <Mountain className="w-3.5 h-3.5 text-teal-300" />
            {footerLabel}
          </span>
          <span className="font-mono">0{index + 1}</span>
        </div>
      </div>
    </motion.article>
  );
};

export const OurExperience = ({ data }) => {
  if (!data) return null;

  const {
    eyebrow = 'Field Record',
    sectionHeading,
    subheading,
    introduction,
    cardTagPrefix = 'MILESTONE',
    cardFooterLabel = 'High-Altitude Alpine Feat',
    milestones = [],
  } = data;

  return (
    <section className="relative bg-[#f5f4f0] text-[#18232b] py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#398b7a]" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.35em] uppercase text-[#398b7a]">
                {subheading || eyebrow}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-semibold uppercase tracking-[-0.05em] leading-[0.96] text-[#18232b]">
              {sectionHeading}
            </h2>
          </div>

          {introduction && (
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base lg:text-lg text-[#53636a] leading-relaxed">
                {introduction}
              </p>
            </div>
          )}
        </div>

        {/* Expedition Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {milestones.map((milestone, index) => (
            <MilestoneCard
              key={milestone.id || milestone.title}
              milestone={milestone}
              index={index}
              tagPrefix={cardTagPrefix}
              footerLabel={cardFooterLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurExperience;
