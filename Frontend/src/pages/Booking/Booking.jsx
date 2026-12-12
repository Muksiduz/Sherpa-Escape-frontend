import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Shield, ArrowUpRight } from 'lucide-react';
import PageHero from '../../components/shared/PageHero';
import Button from '../../components/common/Button';
import { packagesData } from '../../data/packagesData';
import { bookingData } from '../../data/bookingData';
import { formatCurrency } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

export const Booking = () => {
  const [searchParams] = useSearchParams();
  const { addToast } = useToast();

  const packageParam = searchParams.get('package');
  const initialPkg =
    packagesData.find((p) => p.id === packageParam)?.id || packagesData[0].id;

  const [selectedPackageId, setSelectedPackageId] = useState(initialPkg);
  const [travelersCount, setTravelersCount] = useState(1);
  const [startDate, setStartDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    specialRequests: '',
  });

  useEffect(() => {
    if (packageParam && packagesData.some((p) => p.id === packageParam)) {
      setSelectedPackageId(packageParam);
    }
  }, [packageParam]);

  const {
    breadcrumbLabel,
    hero,
    steps,
    submitLabel,
    summary,
    confirmation,
  } = bookingData;

  const currentPackage =
    packagesData.find((p) => p.id === selectedPackageId) || packagesData[0];
  const totalPrice = currentPackage.price * Number(travelersCount);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    addToast(confirmation.toastMessage, 'success');
  };

  const toDateInputValue = (dateLabel) => {
    const parsed = new Date(dateLabel);
    if (Number.isNaN(parsed.getTime())) return '';
    return parsed.toISOString().split('T')[0];
  };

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

      <section className="py-16 sm:py-24 bg-[#080e18]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
          {submitted ? (
            <div className="max-w-2xl mx-auto bg-[#f5f4f0] text-[#18232b] p-10 sm:p-14 border border-white/15 text-center space-y-5">
              <CheckCircle2 className="w-14 h-14 text-[#398b7a] mx-auto" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#398b7a] block">
                {confirmation.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight">
                {confirmation.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#53636a] leading-relaxed">
                Thank you, <strong className="text-[#18232b]">{formData.fullName}</strong>.
                We have received your reservation request for{' '}
                <strong className="text-[#398b7a]">{currentPackage.title}</strong> for{' '}
                {travelersCount} traveler(s).
              </p>
              <p className="text-xs text-[#53636a]">
                {confirmation.secondaryNote} <strong>{formData.email}</strong>.
              </p>
              <div className="pt-4">
                <Button variant="outlineDark" onClick={() => setSubmitted(false)}>
                  {confirmation.resetLabel}
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Reservation Form */}
              <div className="lg:col-span-8">
                <form
                  onSubmit={handleSubmit}
                  className="bg-[#f5f4f0] text-[#18232b] p-7 sm:p-12 border border-white/15 space-y-10"
                >
                  {/* Step 01: Package Selection */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 pb-3 border-b border-[#18232b]/15">
                      <span className="font-mono text-xs font-semibold text-[#398b7a]">
                        {steps.packageSelection.number}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight">
                        {steps.packageSelection.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {packagesData.map((pkg) => {
                        const isSelected = selectedPackageId === pkg.id;
                        return (
                          <button
                            type="button"
                            key={pkg.id}
                            onClick={() => setSelectedPackageId(pkg.id)}
                            className={`text-left p-5 border transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#18232b] bg-[#18232b] text-white'
                                : 'border-[#18232b]/15 bg-white text-[#18232b] hover:border-[#398b7a]'
                            }`}
                          >
                            <div className="flex justify-between items-start gap-2">
                              <span
                                className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
                                  isSelected ? 'text-teal-300' : 'text-[#398b7a]'
                                }`}
                              >
                                {pkg.destination}
                              </span>
                              <span className="font-display text-lg font-semibold">
                                {formatCurrency(pkg.price)}
                              </span>
                            </div>
                            <h4 className="font-display text-base font-semibold uppercase tracking-tight mt-2 line-clamp-1">
                              {pkg.title}
                            </h4>
                            <span
                              className={`text-xs mt-1 block ${
                                isSelected ? 'text-white/65' : 'text-[#53636a]'
                              }`}
                            >
                              {pkg.duration}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 02: Date & Team Size */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 pb-3 border-b border-[#18232b]/15">
                      <span className="font-mono text-xs font-semibold text-[#398b7a]">
                        {steps.tripParameters.number}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight">
                        {steps.tripParameters.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                          {steps.tripParameters.dateLabel}
                        </label>
                        <input
                          type="date"
                          required
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] focus:outline-none focus:border-[#398b7a] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                          {steps.tripParameters.travelersLabel}
                        </label>
                        <select
                          value={travelersCount}
                          onChange={(e) => setTravelersCount(Number(e.target.value))}
                          className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] focus:outline-none focus:border-[#398b7a] transition-colors"
                        >
                          {Array.from(
                            { length: steps.tripParameters.maxTravelers },
                            (_, idx) => idx + 1
                          ).map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Traveler' : 'Travelers'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {currentPackage.departureDates &&
                      currentPackage.departureDates.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53636a] block">
                            {steps.tripParameters.suggestedDatesLabel}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {currentPackage.departureDates.map((d, idx) => {
                              const iso = toDateInputValue(d);
                              const active = iso && startDate === iso;
                              return (
                                <button
                                  type="button"
                                  key={idx}
                                  onClick={() => iso && setStartDate(iso)}
                                  className={`px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#18232b] text-white border-[#18232b]'
                                      : 'bg-white text-[#18232b] border-[#18232b]/20 hover:border-[#398b7a]'
                                  }`}
                                >
                                  {d}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                  </div>

                  {/* Step 03: Traveler Details */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 pb-3 border-b border-[#18232b]/15">
                      <span className="font-mono text-xs font-semibold text-[#398b7a]">
                        {steps.travelerDetails.number}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight">
                        {steps.travelerDetails.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                          {steps.travelerDetails.fields.fullName.label}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          placeholder={steps.travelerDetails.fields.fullName.placeholder}
                          className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                          {steps.travelerDetails.fields.email.label}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder={steps.travelerDetails.fields.email.placeholder}
                          className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                          {steps.travelerDetails.fields.phone.label}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder={steps.travelerDetails.fields.phone.placeholder}
                          className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                          {steps.travelerDetails.fields.country.label}
                        </label>
                        <input
                          type="text"
                          value={formData.country}
                          onChange={(e) =>
                            setFormData({ ...formData, country: e.target.value })
                          }
                          placeholder={steps.travelerDetails.fields.country.placeholder}
                          className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                        {steps.travelerDetails.fields.specialRequests.label}
                      </label>
                      <textarea
                        rows={3}
                        value={formData.specialRequests}
                        onChange={(e) =>
                          setFormData({ ...formData, specialRequests: e.target.value })
                        }
                        placeholder={
                          steps.travelerDetails.fields.specialRequests.placeholder
                        }
                        className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#18232b] text-white hover:bg-[#398b7a] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                  >
                    <span>{submitLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              </div>

              {/* Sticky Price Summary Sidebar */}
              <div className="lg:col-span-4">
                <div className="bg-[#101b23] text-white p-7 sm:p-8 border border-white/10 sticky top-28 space-y-6">
                  <div className="border-b border-white/15 pb-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-300 block mb-1">
                      {summary.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">
                      {summary.heading}
                    </h3>
                  </div>

                  <div className="flex gap-4 items-center">
                    <img
                      src={currentPackage.image}
                      alt={currentPackage.title}
                      className="w-20 h-20 object-cover shrink-0 border border-white/15"
                    />
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300 block">
                        {currentPackage.destination}
                      </span>
                      <h4 className="font-display text-base font-semibold uppercase tracking-tight text-white mt-0.5">
                        {currentPackage.title}
                      </h4>
                      <span className="text-xs text-white/55 block mt-0.5">
                        {currentPackage.duration}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs border-t border-white/10 pt-5">
                    <div className="flex justify-between text-white/70">
                      <span>{summary.basePriceLabel}</span>
                      <span className="font-mono text-white">
                        {formatCurrency(currentPackage.price)}
                      </span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>{summary.travelersLabel}</span>
                      <span className="font-mono text-white">{travelersCount}</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>{summary.permitsLabel}</span>
                      <span className="text-teal-300 font-semibold">
                        {summary.permitsValue}
                      </span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>{summary.guideLabel}</span>
                      <span className="text-teal-300 font-semibold">
                        {summary.guideValue}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-white/15 pt-5">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 block">
                      {summary.totalLabel}
                    </span>
                    <span className="font-display text-3xl sm:text-4xl font-semibold text-cyan-300 mt-1 block">
                      {formatCurrency(totalPrice)}
                    </span>
                  </div>

                  <div className="bg-[#07111c] border border-cyan-400/25 p-4 text-xs text-white/70 flex items-start gap-3 leading-relaxed">
                    <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{summary.guaranteeNote}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Booking;
