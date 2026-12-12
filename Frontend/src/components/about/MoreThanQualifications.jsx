import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mountain, ArrowUpRight } from 'lucide-react';

export const MoreThanQualifications = ({ data }) => {
  if (!data) return null;

  const {
    sectionHeading,
    subheading,
    paragraphs = [],
    highlightStatements = [],
    closingStatement,
    ctaButtons = [],
  } = data;

  return (
    <section className="relative bg-[#07111c] text-white py-24 sm:py-32 overflow-hidden border-t border-white/10">
      <Mountain className="w-[460px] h-[460px] text-white/[0.025] absolute -right-20 -bottom-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-36 h-[2px] bg-cyan-400" />

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-4xl space-y-8">
          <div>
            {subheading && (
              <div className="flex items-center gap-4 mb-6">
                <span className="w-9 h-px bg-cyan-400" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
                  {subheading}
                </span>
              </div>
            )}
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold uppercase tracking-[-0.05em] leading-[0.98]">
              {sectionHeading}
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base lg:text-lg text-white/70 leading-relaxed max-w-3xl">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {highlightStatements.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlightStatements.map((statement, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-[#101b23] border border-cyan-400/25 p-6 sm:p-8 flex items-center gap-4"
                >
                  <span className="font-mono text-xs text-cyan-400">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display text-base sm:text-lg font-semibold tracking-[0.04em] text-white uppercase">
                    {statement}
                  </h4>
                </motion.div>
              ))}
            </div>
          )}

          {closingStatement && (
            <div className="pt-8 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <p className="text-xl sm:text-2xl font-light text-white/90 italic flex items-center gap-4">
                <span className="w-8 h-px bg-cyan-400 shrink-0" />
                <span>{closingStatement}</span>
              </p>

              {ctaButtons.length > 0 && (
                <div className="flex flex-wrap gap-3 shrink-0">
                  {ctaButtons.map((btn, idx) => {
                    const isPrimary = btn.variant === 'primary';
                    return (
                      <Link
                        key={idx}
                        to={btn.link}
                        className={`group inline-flex items-center gap-3 px-6 py-4 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                          isPrimary
                            ? 'bg-cyan-400 text-[#07111c] hover:bg-white'
                            : 'border border-white/35 text-white hover:bg-white hover:text-[#07111c]'
                        }`}
                      >
                        <span>{btn.label}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MoreThanQualifications;
