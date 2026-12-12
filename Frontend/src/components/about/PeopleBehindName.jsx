import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export const PeopleBehindName = ({ data }) => {
  if (!data) return null;

  const {
    sectionHeading,
    subheading,
    paragraphs = [],
    quoteEyebrow = 'Guiding Ethos',
    highlightQuote,
    quoteAttribution = 'Sherpa Escapes Core Philosophy',
  } = data;

  return (
    <section className="relative bg-[#eae9e2] text-[#17252b] py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {subheading && (
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#398b7a]" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#398b7a]">
                  {subheading}
                </span>
              </div>
            )}

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-[-0.05em] leading-[0.98] text-[#17252b]">
              {sectionHeading}
            </h2>

            <div className="space-y-4 pt-2 text-sm sm:text-base lg:text-lg text-[#53636a] leading-relaxed">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlight Quote Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative bg-[#17252b] text-white p-8 sm:p-12 border border-[#17252b] overflow-hidden">
              <div className="absolute top-0 left-0 w-24 h-[2px] bg-teal-300" />
              <Quote className="w-16 h-16 text-white/10 absolute -top-2 -right-2 pointer-events-none" />

              <div className="relative space-y-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-teal-300 block">
                  {quoteEyebrow}
                </span>
                <blockquote className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] leading-snug text-white">
                  "{highlightQuote}"
                </blockquote>
                <div className="pt-4 border-t border-white/15 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-white/60">
                  <span className="w-6 h-px bg-teal-300" />
                  <span>{quoteAttribution}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PeopleBehindName;
