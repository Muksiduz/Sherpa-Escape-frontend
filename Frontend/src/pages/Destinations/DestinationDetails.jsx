import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Star,
  Calendar,
  Activity,
  Check,
  Mountain,
  ArrowUpRight,
} from 'lucide-react';
import Breadcrumb from '../../components/shared/Breadcrumb';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import { travelService } from '../../services/travelService';
import { destinationsPageData } from '../../data/destinationsData';
import { formatCurrency } from '../../utils/formatters';

export const DestinationDetails = () => {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);

  const { detailsPage, breadcrumbLabel } = destinationsPageData;

  useEffect(() => {
    setLoading(true);
    travelService.getDestinationById(id).then((data) => {
      setDestination(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader fullScreen />;

  if (!destination) {
    return (
      <div className="bg-[#07111c] text-white py-28 px-6">
        <div className="max-w-2xl mx-auto text-center border border-white/15 bg-[#101820] p-12 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight">
            {detailsPage.notFoundTitle}
          </h2>
          <p className="text-sm text-white/65">{detailsPage.notFoundDescription}</p>
          <Link to="/destinations" className="inline-block pt-2">
            <Button variant="primary">{detailsPage.notFoundCta}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const inclusions = destination.inclusions || detailsPage.defaultInclusions;

  return (
    <div className="flex flex-col bg-[#07111c] text-white">
      {/* Cinematic Hero */}
      <section className="relative overflow-hidden bg-[#07111c] border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={destination.image}
            alt={destination.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/65 to-[#07111c]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07111c] via-[#07111c]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-16 sm:pb-24">
          <div className="mb-10">
            <Breadcrumb
              items={[
                { name: breadcrumbLabel, path: '/destinations' },
                { name: destination.title },
              ]}
              theme="dark"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="lg:col-span-8 space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1.5 bg-cyan-400/15 border border-cyan-400/35 text-cyan-300 text-[10px] font-semibold uppercase tracking-[0.25em]">
                  {destination.category}
                </span>
                <span className="px-3.5 py-1.5 bg-black/40 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>
                    {destination.rating} ({destination.reviewsCount})
                  </span>
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[78px] font-semibold uppercase tracking-[-0.05em] leading-[0.94]">
                {destination.title}
              </h1>

              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-teal-300">
                <MapPin className="w-4 h-4" />
                <span>{destination.country}</span>
              </div>
            </motion.div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="bg-[#101b23]/90 backdrop-blur-md border border-white/15 p-6 sm:p-8 min-w-[260px]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 block">
                  {detailsPage.startingFromLabel}
                </span>
                <span className="font-display text-3xl sm:text-4xl font-semibold text-cyan-300 block mt-1">
                  {formatCurrency(destination.priceFrom)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body */}
      <section className="bg-[#f5f4f0] text-[#18232b] py-16 sm:py-24">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#398b7a]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#398b7a]">
                  {detailsPage.aboutEyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-[-0.04em] text-[#18232b]">
                {detailsPage.aboutHeading}
              </h2>
              <p className="text-base sm:text-lg text-[#18232b]/85 leading-relaxed">
                {destination.description}
              </p>
              <p className="text-sm sm:text-base text-[#53636a] leading-relaxed">
                {detailsPage.aboutExtendedNote}
              </p>
            </div>

            {/* Regional Highlights */}
            {destination.highlights && destination.highlights.length > 0 && (
              <div className="pt-8 border-t border-[#18232b]/15 space-y-5">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] text-[#18232b]">
                  Route Highlights
                </h3>
                <div className="space-y-3">
                  {destination.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-4 bg-[#eae9e2] border border-[#18232b]/10"
                    >
                      <span className="font-mono text-xs text-[#398b7a] pt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="text-sm text-[#18232b]/85 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions */}
            <div className="pt-8 border-t border-[#18232b]/15 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#398b7a]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#398b7a]">
                  {detailsPage.inclusionsEyebrow}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] text-[#18232b]">
                {detailsPage.inclusionsHeading}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {inclusions.map((inc, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 p-4 bg-white border border-[#18232b]/10 text-sm text-[#18232b]"
                  >
                    <Check className="w-4 h-4 text-[#398b7a] shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Info Dark Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-[#101b23] text-white p-7 sm:p-8 border border-white/10 sticky top-28 space-y-6">
              <div className="border-b border-white/15 pb-4">
                <span className="text-[10px] uppercase tracking-[0.28em] text-teal-300 block mb-1">
                  Dossier
                </span>
                <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">
                  {detailsPage.keyInfoHeading}
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-white/55 flex items-center gap-2 uppercase tracking-[0.14em] text-[10px]">
                    <Activity className="w-4 h-4 text-teal-300" />
                    <span>{detailsPage.labels.difficulty}</span>
                  </span>
                  <span className="font-semibold text-white">
                    {destination.difficulty}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-white/55 flex items-center gap-2 uppercase tracking-[0.14em] text-[10px]">
                    <Calendar className="w-4 h-4 text-teal-300" />
                    <span>{detailsPage.labels.bestSeason}</span>
                  </span>
                  <span className="font-semibold text-white">
                    {destination.bestSeason}
                  </span>
                </div>

                {destination.elevation && (
                  <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                    <span className="text-white/55 flex items-center gap-2 uppercase tracking-[0.14em] text-[10px]">
                      <Mountain className="w-4 h-4 text-teal-300" />
                      <span>{detailsPage.labels.elevation}</span>
                    </span>
                    <span className="font-semibold text-white">
                      {destination.elevation}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-white/55 flex items-center gap-2 uppercase tracking-[0.14em] text-[10px]">
                    <MapPin className="w-4 h-4 text-teal-300" />
                    <span>{detailsPage.labels.country}</span>
                  </span>
                  <span className="font-semibold text-white">
                    {destination.country}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <Link
                  to="/booking"
                  className="group w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-cyan-400 text-[#07111c] hover:bg-white text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300"
                >
                  <span>{detailsPage.bookCtaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  to="/packages"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 border border-white/30 text-white hover:bg-white hover:text-[#07111c] text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300"
                >
                  <span>{detailsPage.browseCtaLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DestinationDetails;
