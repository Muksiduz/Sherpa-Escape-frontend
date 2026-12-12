import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowUpRight } from 'lucide-react';
import { notFoundData } from '../../data/notFoundData';

export const NotFound = () => {
  const { code, eyebrow, heading, description, primaryCta, secondaryCta } =
    notFoundData;

  return (
    <section className="relative min-h-[78vh] flex items-center bg-[#07111c] text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-teal-900/15 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 0.7px, transparent 0.7px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 py-24 text-center space-y-8">
        <div className="inline-flex items-center justify-center w-16 h-16 border border-cyan-400/40 bg-cyan-950/30 text-cyan-300 mx-auto">
          <Compass className="w-7 h-7" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-cyan-400" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
              {code} · {eyebrow}
            </span>
            <span className="w-8 h-px bg-cyan-400" />
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-[-0.05em] leading-[0.95]">
            {heading}
          </h1>

          <p className="text-sm sm:text-base text-white/65 max-w-lg mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to={primaryCta.link}
            className="group inline-flex items-center gap-3 px-7 py-4 bg-cyan-400 text-[#07111c] hover:bg-white text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300"
          >
            <span>{primaryCta.label}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            to={secondaryCta.link}
            className="inline-flex items-center gap-3 px-7 py-4 border border-white/35 text-white hover:bg-white hover:text-[#07111c] text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300"
          >
            <span>{secondaryCta.label}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
