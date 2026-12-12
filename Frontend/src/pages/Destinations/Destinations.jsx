import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Search, ArrowUpRight } from 'lucide-react';
import PageHero from '../../components/shared/PageHero';
import { destinationsData, destinationsPageData } from '../../data/destinationsData';
import { formatCurrency } from '../../utils/formatters';

export const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const {
    breadcrumbLabel,
    hero,
    categories,
    searchPlaceholder,
    emptyState,
    cardLabels,
    bottomCta,
  } = destinationsPageData;

  const filteredDestinations = destinationsData.filter((dest) => {
    const matchesSearch =
      dest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategory === 'All' || dest.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="flex flex-col bg-[#080e18] text-white">
      <PageHero
        breadcrumbItems={[{ name: breadcrumbLabel }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.image}
        sideLabel={hero.sideLabel}
        sideText={hero.sideText}
      />

      {/* Filter & Search Bar */}
      <section className="bg-[#101b23] border-b border-white/10">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-teal-300 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-11 pr-4 py-3 text-sm bg-[#07111c] text-white placeholder-white/40 border border-white/15 focus:outline-none focus:border-teal-300 transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] border transition-all cursor-pointer ${
                    active
                      ? 'bg-teal-300 text-[#101b23] border-teal-300'
                      : 'bg-transparent text-white/65 border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 sm:py-24 bg-[#080e18]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredDestinations.map((dest, index) => (
              <motion.article
                key={dest.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="group bg-[#101820] border border-white/10 hover:border-teal-300/45 transition-colors duration-500 flex flex-col overflow-hidden"
              >
                {/* Image */}
                <Link
                  to={`/destinations/${dest.id}`}
                  className="relative aspect-[16/10] overflow-hidden bg-[#17232d] block"
                >
                  <img
                    src={dest.image}
                    alt={dest.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/25 to-black/20" />

                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="px-3 py-1.5 backdrop-blur-md bg-black/35 border border-white/15 text-[9px] font-mono tracking-[0.22em] uppercase text-white/90">
                      {cardLabels.prefix} / {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="flex items-center gap-1.5 px-3 py-1.5 backdrop-blur-md bg-black/45 border border-white/15 text-xs font-semibold text-white">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{dest.rating}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] text-teal-300 font-semibold text-[10px]">
                      <MapPin className="w-3.5 h-3.5" />
                      {dest.country}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/70">
                      {cardLabels.bestSeasonPrefix} {dest.bestSeason}
                    </span>
                  </div>
                </Link>

                {/* Body */}
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-teal-300">
                        {dest.category}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/45">
                        {dest.difficulty}
                      </span>
                    </div>

                    <Link to={`/destinations/${dest.id}`}>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] text-white group-hover:text-teal-300 transition-colors">
                        {dest.title}
                      </h3>
                    </Link>

                    <p className="mt-3 text-sm text-white/65 leading-relaxed">
                      {dest.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 block">
                        {cardLabels.startingFrom}
                      </span>
                      <span className="font-display text-2xl font-semibold text-white mt-0.5 block">
                        {formatCurrency(dest.priceFrom)}
                      </span>
                    </div>

                    <Link
                      to={`/destinations/${dest.id}`}
                      className="inline-flex items-center gap-3 px-5 py-3 border border-white/30 text-[10px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-teal-300 hover:text-[#101820] hover:border-teal-300 transition-all duration-300"
                    >
                      <span>{cardLabels.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-20 border border-white/15 bg-[#101820]">
              <p className="text-base text-white/70">{emptyState.message}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="mt-5 px-6 py-3 border border-teal-300/50 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-300 hover:bg-teal-300 hover:text-[#101820] transition-colors cursor-pointer"
              >
                {emptyState.resetLabel}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Custom Route CTA */}
      {bottomCta && (
        <section className="bg-[#14221f] border-t border-white/10 py-20 sm:py-24">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px bg-emerald-300" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-emerald-200/80">
                  {bottomCta.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.045em] leading-[0.98] text-white">
                {bottomCta.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/65 max-w-xl leading-relaxed">
                {bottomCta.description}
              </p>
            </div>

            <Link
              to={bottomCta.buttonLink}
              className="group inline-flex items-center gap-3 px-7 py-4 bg-emerald-300 text-[#14221f] hover:bg-white text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 self-start lg:self-auto shrink-0"
            >
              <span>{bottomCta.buttonLabel}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Destinations;
