import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, MessageSquare } from 'lucide-react';
import PageHero from '../../components/shared/PageHero';
import { faqData, faqPageData } from '../../data/faqData';

export const FAQ = () => {
  const [openIds, setOpenIds] = useState([1]);

  const { breadcrumbLabel, hero, cta } = faqPageData;

  const toggleAccordion = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col bg-[#f5f4f0] text-[#18232b]">
      <PageHero
        breadcrumbItems={[{ name: breadcrumbLabel }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.image}
        sideLabel={hero.sideLabel}
        sideText={hero.sideText}
      />

      {/* Accordion List */}
      <section className="py-16 sm:py-24 bg-[#f5f4f0]">
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <div className="border-t border-[#18232b]/20">
            {faqData.map((item, idx) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="border-b border-[#18232b]/20 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-7 flex items-start justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div className="flex items-start gap-5 sm:gap-7">
                      <span className="font-mono text-xs text-[#398b7a] pt-1.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        {item.category && (
                          <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#53636a] block mb-1.5">
                            {item.category}
                          </span>
                        )}
                        <span className="font-display text-lg sm:text-2xl font-semibold uppercase tracking-[-0.025em] text-[#18232b] group-hover:text-[#398b7a] transition-colors">
                          {item.question}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`w-10 h-10 border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#18232b] border-[#18232b] text-white'
                          : 'border-[#18232b]/25 text-[#18232b] group-hover:border-[#398b7a]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-9 sm:pl-12 pr-4 text-sm sm:text-base text-[#53636a] leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="bg-[#14221f] text-white py-20 sm:py-24 border-t border-white/10">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-4 h-4 text-emerald-300" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-emerald-200/80">
                {cta.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.045em] leading-[0.98]">
              {cta.title}
            </h2>
            <p className="text-sm sm:text-base text-white/65 max-w-xl leading-relaxed">
              {cta.description}
            </p>
          </div>

          <Link
            to={cta.buttonLink}
            className="group inline-flex items-center gap-3 px-7 py-4 bg-emerald-300 text-[#14221f] hover:bg-white text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 self-start lg:self-auto shrink-0"
          >
            <span>{cta.buttonLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
