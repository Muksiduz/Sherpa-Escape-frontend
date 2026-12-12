import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  HeartPulse,
  Compass,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';

const iconMap = {
  'Basic & Advanced Mountaineering': Award,
  'Wilderness First Response': HeartPulse,
  'Search & Rescue': ShieldCheck,
  'High-altitude expedition leadership': Compass,
  'Mountain safety and risk management': AlertTriangle,
  'Outdoor education': BookOpen,
};

export const Qualifications = ({ data }) => {
  if (!data) return null;

  const {
    sectionHeading,
    subheading,
    introduction,
    sideQuoteLabel,
    sideQuote,
    qualifications = [],
    closingParagraph,
  } = data;

  return (
    <section className="relative bg-[#14221f] text-white py-24 sm:py-32 overflow-hidden">
      {/* Ambient glows matching ApproachSection */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-emerald-900/15 blur-[130px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-black/25 blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            {subheading && (
              <div className="flex items-center gap-4 mb-6">
                <span className="w-9 h-px bg-emerald-400/70" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-emerald-200/80">
                  {subheading}
                </span>
              </div>
            )}
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[74px] font-semibold uppercase tracking-[-0.055em] leading-[0.98]">
              {sectionHeading}
            </h2>
            {introduction && (
              <p className="mt-6 max-w-2xl text-sm sm:text-base lg:text-lg text-white/60 leading-relaxed">
                {introduction}
              </p>
            )}
          </div>

          {sideQuote && (
            <div className="lg:col-span-4 border-l border-emerald-300/30 pl-6 space-y-2">
              {sideQuoteLabel && (
                <span className="block text-[10px] uppercase tracking-[0.28em] text-emerald-200/70">
                  {sideQuoteLabel}
                </span>
              )}
              <p className="text-base sm:text-lg font-light text-white/85 leading-relaxed">
                "{sideQuote}"
              </p>
            </div>
          )}
        </div>

        {/* Qualifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {qualifications.map((item, index) => {
            const Icon = iconMap[item.title] || ShieldCheck;
            return (
              <motion.div
                key={item.id || item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.07 }}
                className="group bg-[#1d302a]/70 border border-white/10 hover:border-emerald-300/45 p-7 sm:p-8 transition-colors duration-500 flex flex-col justify-between min-h-[260px]"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-white/45">
                    0{index + 1} / 0{qualifications.length}
                  </span>
                  <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-emerald-200/85 group-hover:bg-emerald-300 group-hover:text-[#14221f] group-hover:border-emerald-300 transition-colors duration-500">
                    <Icon className="w-5 h-5" strokeWidth={1.4} />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[-0.02em] text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing paragraph */}
        {closingParagraph && (
          <div className="mt-16 sm:mt-20 pt-8 border-t border-white/15 max-w-4xl">
            <p className="text-sm sm:text-base lg:text-lg text-white/75 leading-relaxed border-l-2 border-emerald-300 pl-5 italic">
              "{closingParagraph}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Qualifications;
