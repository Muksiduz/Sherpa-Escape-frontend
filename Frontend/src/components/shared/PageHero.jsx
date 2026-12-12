import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Breadcrumb from './Breadcrumb';

const defaultHeroFallback =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85';

export const PageHero = ({
  breadcrumbItems = [],
  eyebrow,
  title,
  subtitle,
  image,
  sideLabel,
  sideText,
  children,
}) => {
  const [imgSrc, setImgSrc] = useState(image || defaultHeroFallback);

  return (
    <section className="relative overflow-hidden bg-[#07111c] text-white border-b border-white/10">
      {/* Background atmospheric imagery */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={imgSrc}
          alt={title || 'Sherpa Escapes'}
          onError={() => setImgSrc(defaultHeroFallback)}
          className="w-full h-full object-cover object-center opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07111c] via-[#07111c]/85 to-[#07111c]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-transparent to-[#07111c]/70" />

        {/* Ambient radial glows & subtle dot texture matching Home */}
        <div className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-teal-900/15 blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-cyan-900/10 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 0.7px, transparent 0.7px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      {/* Top Cyan Hairline Accent */}
      <div className="absolute top-0 left-0 w-36 h-[2px] bg-cyan-400" />

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-16 sm:pb-24">
        {breadcrumbItems.length > 0 && (
          <div className="mb-8 sm:mb-10">
            <Breadcrumb items={breadcrumbItems} theme="dark" />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            {eyebrow && (
              <div className="flex items-center gap-4 mb-6">
                <span className="w-9 h-px bg-cyan-400" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-[0.35em] uppercase text-cyan-300">
                  {eyebrow}
                </span>
              </div>
            )}

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[78px] font-semibold uppercase tracking-[-0.05em] leading-[0.95] text-white">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-6 max-w-2xl text-sm sm:text-base lg:text-lg text-white/70 leading-relaxed">
                {subtitle}
              </p>
            )}

            {children && <div className="mt-8">{children}</div>}
          </motion.div>

          {(sideLabel || sideText) && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-4 lg:pb-1"
            >
              <div className="border-l border-cyan-400/50 pl-6 space-y-2.5">
                {sideLabel && (
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-300">
                    {sideLabel}
                  </span>
                )}
                {sideText && (
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                    {sideText}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
