import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Users, Star, ArrowUpRight, Search, Mountain } from 'lucide-react';
import PageHero from '../../components/shared/PageHero';
import { packagesData, packagesPageData } from '../../data/packagesData';
import { formatCurrency } from '../../utils/formatters';

export const Packages = () => {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedDestination, setSelectedDestination] = useState('All');

  const {
    breadcrumbLabel,
    hero,
    destinationFilters,
    searchPlaceholder,
    emptyState,
    cardLabels,
  } = packagesPageData;

  const filteredPackages = packagesData.filter((pkg) => {
    const matchesSearch =
      pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDest =
      selectedDestination === 'All' || pkg.destination === selectedDestination;
    return matchesSearch && matchesDest;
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
            <Search className="w-4 h-4 text-cyan-300 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-11 pr-4 py-3 text-sm bg-[#07111c] text-white placeholder-white/40 border border-white/15 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {destinationFilters.map((dest) => {
              const active = selectedDestination === dest;
              return (
                <button
                  key={dest}
                  type="button"
                  onClick={() => setSelectedDestination(dest)}
                  className={`px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] border transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-400 text-[#07111c] border-cyan-400'
                      : 'bg-transparent text-white/65 border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {dest}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 sm:py-24 bg-[#080e18]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPackages.map((pkg, index) => (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="group bg-[#101820] border border-white/10 hover:border-cyan-400/45 transition-colors duration-500 flex flex-col overflow-hidden"
              >
                {/* Image */}
                <Link
                  to={`/packages/${pkg.id}`}
                  className="relative aspect-[16/10] overflow-hidden bg-[#17232d] block"
                >
                  <img
                    src={pkg.image}
                    alt={pkg.title}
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
                      <span>
                        {pkg.rating} ({pkg.reviewsCount})
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cyan-300">
                      {pkg.destination}
                    </span>
                    {pkg.elevation && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.15em] text-white/75">
                        <Mountain className="w-3.5 h-3.5 text-cyan-300" />
                        {pkg.elevation}
                      </span>
                    )}
                  </div>
                </Link>

                {/* Body */}
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <Link to={`/packages/${pkg.id}`}>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] text-white group-hover:text-cyan-300 transition-colors">
                        {pkg.title}
                      </h3>
                    </Link>
                    <p className="mt-3 text-sm text-white/65 leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-3 text-xs text-white/70">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span className="truncate">{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span className="truncate">{pkg.groupSize}</span>
                      </div>
                      <div className="text-right font-mono text-[10px] uppercase tracking-[0.15em] text-white/55 self-center">
                        {pkg.difficulty}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 block">
                        {cardLabels.priceLabel}
                      </span>
                      <span className="font-display text-2xl font-semibold text-white mt-0.5 block">
                        {formatCurrency(pkg.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Link
                        to={`/booking?package=${pkg.id}`}
                        className="px-4 py-3 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors"
                      >
                        {cardLabels.reserveCta}
                      </Link>
                      <Link
                        to={`/packages/${pkg.id}`}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-cyan-400 text-[#07111c] hover:bg-white text-[10px] font-bold uppercase tracking-[0.18em] transition-all duration-300"
                      >
                        <span>{cardLabels.viewCta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPackages.length === 0 && (
            <div className="text-center py-20 border border-white/15 bg-[#101820]">
              <p className="text-base text-white/70">{emptyState.message}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDestination('All');
                }}
                className="mt-5 px-6 py-3 border border-cyan-400/50 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300 hover:bg-cyan-400 hover:text-[#07111c] transition-colors cursor-pointer"
              >
                {emptyState.resetLabel}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Packages;
