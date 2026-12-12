import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import PageHero from '../../components/shared/PageHero';
import Button from '../../components/common/Button';
import { contactData } from '../../data/contactData';
import { useToast } from '../../context/ToastContext';

const channelIcons = {
  address: MapPin,
  phone: Phone,
  email: Mail,
  hours: Clock,
};

export const Contact = () => {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const { breadcrumbLabel, hero, infoSection, form } = contactData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    addToast(form.success.toastMessage, 'success');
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

      {/* Contact Split Section */}
      <section className="py-16 sm:py-24 bg-[#080e18]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Info Desk */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#101b23] border border-white/10 p-8 sm:p-10 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-px bg-teal-300" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-teal-300">
                    {infoSection.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-semibold uppercase tracking-tight">
                  {infoSection.heading}
                </h2>
                <p className="mt-3 text-sm text-white/65 leading-relaxed">
                  {infoSection.description}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-white/10">
                {infoSection.channels.map((channel) => {
                  const Icon = channelIcons[channel.id] || Compass;
                  return (
                    <div key={channel.id} className="flex items-start gap-4">
                      <div className="w-10 h-10 border border-white/15 bg-black/25 text-teal-300 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45 block">
                          {channel.label}
                        </span>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="text-sm text-white hover:text-teal-300 transition-colors mt-0.5 block"
                          >
                            {channel.value}
                          </a>
                        ) : (
                          <span className="text-sm text-white/85 mt-0.5 block">
                            {channel.value}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {infoSection.ethosNote && (
                <div className="pt-6 border-t border-white/10">
                  <p className="text-xs text-white/55 italic border-l-2 border-teal-300 pl-4 leading-relaxed">
                    "{infoSection.ethosNote}"
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Form on Warm Editorial Stone */}
          <div className="lg:col-span-7">
            <div className="bg-[#f5f4f0] text-[#18232b] p-8 sm:p-12 border border-white/10">
              {submitted ? (
                <div className="text-center py-14 space-y-5 max-w-md mx-auto">
                  <CheckCircle2 className="w-14 h-14 text-[#398b7a] mx-auto" />
                  <h3 className="font-display text-3xl font-semibold uppercase tracking-tight text-[#18232b]">
                    {form.success.heading}
                  </h3>
                  <p className="text-sm text-[#53636a] leading-relaxed">
                    {form.success.description}
                  </p>
                  <div className="pt-2">
                    <Button
                      variant="outlineDark"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          destination: '',
                          message: '',
                        });
                      }}
                    >
                      {form.success.resetLabel}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="pb-4 border-b border-[#18232b]/15">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#398b7a] block mb-2">
                      {form.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-[#18232b]">
                      {form.heading}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                        {form.fields.name.label}
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={form.fields.name.placeholder}
                        className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                        {form.fields.email.label}
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={form.fields.email.placeholder}
                        className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                        {form.fields.phone.label}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={form.fields.phone.placeholder}
                        className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                        {form.fields.destination.label}
                      </label>
                      <input
                        type="text"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        placeholder={form.fields.destination.placeholder}
                        className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-[#53636a] uppercase tracking-[0.2em] mb-2">
                      {form.fields.message.label}
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={form.fields.message.placeholder}
                      className="w-full px-4 py-3 bg-white border border-[#18232b]/20 text-sm text-[#18232b] placeholder-[#53636a]/50 focus:outline-none focus:border-[#398b7a] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#18232b] text-white hover:bg-[#398b7a] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4" />
                    <span>{form.submitLabel}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
