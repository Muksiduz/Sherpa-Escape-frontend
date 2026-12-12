import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Award, Clock } from 'lucide-react';

const defaultFallbackImage =
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85';

export const TeamCard = ({
  member,
  index = 0,
  specialityLabel = 'Expedition Speciality',
  qualificationsLabel = 'Certified Qualifications',
}) => {
  if (!member) return null;

  const [imageSrc, setImageSrc] = useState(member.image || defaultFallbackImage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#1e2d27]/80 border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
    >
      {/* Portrait Column */}
      <div className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:min-h-[460px] bg-[#101815] overflow-hidden">
        <img
          src={imageSrc}
          alt={member.name}
          onError={() => setImageSrc(defaultFallbackImage)}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101815]/90 via-transparent to-black/20" />

        <span className="absolute top-6 left-6 text-[10px] font-mono tracking-[0.28em] text-white/80">
          {String(index + 1).padStart(2, '0')}
        </span>

        {member.experience && (
          <div className="absolute bottom-6 left-6 right-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b8d2a9]">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{member.experience}</span>
          </div>
        )}
      </div>

      {/* Details Column */}
      <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#a9c4a6]">
              {member.designation}
            </span>
            {member.origin && (
              <span className="text-xs text-white/60 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#a9c4a6]" />
                <span>{member.origin}</span>
              </span>
            )}
          </div>

          <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-[-0.04em] text-[#f2f0e9]">
            {member.name}
          </h3>

          {member.shortDescription && (
            <p className="text-sm sm:text-base font-medium text-white/85 italic border-l-2 border-[#a9c4a6] pl-4">
              "{member.shortDescription}"
            </p>
          )}

          {member.biography && (
            <p className="text-sm text-white/65 leading-relaxed">
              {member.biography}
            </p>
          )}

          {member.speciality && (
            <div className="pt-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a9c4a6] block mb-1.5">
                {specialityLabel}
              </span>
              <span className="text-sm text-white/85">{member.speciality}</span>
            </div>
          )}
        </div>

        {/* Qualifications Badges */}
        {member.qualifications && member.qualifications.length > 0 && (
          <div className="pt-6 border-t border-white/10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45 block mb-3">
              {qualificationsLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {member.qualifications.map((qual, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-2 border border-white/15 bg-black/20 text-[#f2f0e9]"
                >
                  <Award className="w-3.5 h-3.5 text-[#a9c4a6]" />
                  <span>{qual}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default TeamCard;
