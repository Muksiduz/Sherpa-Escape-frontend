import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clock,
  Users,
  Star,
  Check,
  X,
  Shield,
  Calendar,
  Mountain,
  ArrowUpRight,
} from 'lucide-react';
import Breadcrumb from '../../components/shared/Breadcrumb';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import { travelService } from '../../services/travelService';
import { packagesPageData } from '../../data/packagesData';
import { formatCurrency } from '../../utils/formatters';

export const PackageDetails = () => {
  const { id } = useParams();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);

  const { detailsPage, breadcrumbLabel } = packagesPageData;

  useEffect(() => {
    setLoading(true);
    travelService.getPackageById(id).then((data) => {
      setPkg(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader fullScreen />;

  if (!pkg) {
    return (
      <div className="bg-[#07111c] text-white py-28 px-6">
        <div className="max-w-2xl mx-auto text-center border border-white/15 bg-[#101820] p-12 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight">
            {detailsPage.notFoundTitle}
          </h2>
          <p className="text-sm text-white/65">{detailsPage.notFoundDescription}</p>
          <Link to="/packages" className="inline-block pt-2">
            <Button variant="primary">{detailsPage.notFoundCta}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const itinerary = pkg.itinerary || [];
  const inclusions = pkg.inclusions || [];
  const exclusions = pkg.exclusions || detailsPage.defaultExclusions;

  return (
    <div className="flex flex-col bg-[#07111c] text-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#07111c] border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/65 to-[#07111c]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07111c] via-[#07111c]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-16 sm:pb-24">
          <div className="mb-10">
            <Breadcrumb
              items={[
                { name: breadcrumbLabel, path: '/packages' },
                { name: pkg.title },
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
                  {pkg.destination}
                </span>
                <span className="px-3.5 py-1.5 bg-black/40 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>
                    {pkg.rating} ({pkg.reviewsCount})
                  </span>
                </span>
                <span className="px-3.5 py-1.5 bg-black/40 border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-white/80">
                  {pkg.difficulty}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[74px] font-semibold uppercase tracking-[-0.05em] leading-[0.94]">
                {pkg.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-white/75 pt-1">
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  {pkg.groupSize}
                </span>
                {pkg.elevation && (
                  <span className="inline-flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-cyan-400" />
                    {pkg.elevation}
                  </span>
                )}
              </div>
            </motion.div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="bg-[#101b23]/90 backdrop-blur-md border border-white/15 p-6 sm:p-8 min-w-[260px]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 block">
                  {detailsPage.sidebarPriceLabel}
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-cyan-300">
                    {formatCurrency(pkg.price)}
                  </span>
                  <span className="text-xs text-white/50">
                    / {detailsPage.sidebarPerPerson}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f5f4f0] text-[#18232b] py-16 sm:py-24">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-14">
            {/* Overview */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#398b7a]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#398b7a]">
                  {detailsPage.overviewEyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-[-0.04em] text-[#18232b]">
                {detailsPage.overviewHeading}
              </h2>
              <p className="text-base sm:text-lg text-[#18232b]/85 leading-relaxed">
                {pkg.description}
              </p>
              <p className="text-sm sm:text-base text-[#53636a] leading-relaxed">
                {detailsPage.overviewExtendedNote}
              </p>
            </div>

            {/* Highlights */}
            {pkg.highlights && pkg.highlights.length > 0 && (
              <div className="pt-8 border-t border-[#18232b]/15 space-y-5">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] text-[#18232b]">
                  {detailsPage.highlightsHeading}
                </h3>
                <div className="space-y-3">
                  {pkg.highlights.map((item, idx) => (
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

            {/* Outline Itinerary */}
            {itinerary.length > 0 && (
              <div className="pt-8 border-t border-[#18232b]/15 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-[#398b7a]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#398b7a]">
                    {detailsPage.itineraryEyebrow}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.03em] text-[#18232b]">
                  {detailsPage.itineraryHeading}
                </h3>

                <div className="border-t border-[#18232b]/15">
                  {itinerary.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 py-6 border-b border-[#18232b]/15"
                    >
                      <div className="sm:col-span-3">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#398b7a]">
                          {item.day}
                        </span>
                      </div>
                      <div className="sm:col-span-9 space-y-1.5">
                        <h4 className="font-display text-lg font-semibold uppercase tracking-tight text-[#18232b]">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#53636a] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions & Exclusions */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-7 border border-[#18232b]/10 space-y-4">
                <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-[#18232b] flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#398b7a]" />
                  <span>{detailsPage.includedHeading}</span>
                </h3>
                <ul className="space-y-3 text-sm text-[#53636a]">
                  {inclusions.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#398b7a] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-7 border border-[#18232b]/10 space-y-4">
                <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-[#18232b] flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>{detailsPage.excludedHeading}</span>
                </h3>
                <ul className="space-y-3 text-sm text-[#53636a]">
                  {exclusions.map((exc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-[#101b23] text-white p-7 sm:p-8 border border-white/10 sticky top-28 space-y-6">
              <div className="border-b border-white/15 pb-5 flex items-baseline justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 block">
                    {detailsPage.sidebarPriceLabel}
                  </span>
                  <span className="font-display text-3xl font-semibold text-cyan-300 mt-1 block">
                    {formatCurrency(pkg.price)}
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/55">
                  {detailsPage.sidebarPerPerson}
                </span>
              </div>

              {pkg.departureDates && pkg.departureDates.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300 block">
                    {detailsPage.departuresLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {pkg.departureDates.map((date, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 border border-white/15 bg-white/5 text-xs font-mono text-white/85"
                      >
                        {date}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-2 border-t border-white/10 text-xs text-white/70">
                {detailsPage.guarantees.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    {idx === 1 ? (
                      <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    ) : (
                      <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    )}
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  to={`/booking?package=${pkg.id}`}
                  className="group w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-cyan-400 text-[#07111c] hover:bg-white text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300"
                >
                  <span>{detailsPage.reserveCtaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 border border-white/30 text-white hover:bg-white hover:text-[#07111c] text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300"
                >
                  <span>{detailsPage.customCtaLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageDetails;
