import React from 'react';
import TeamCard from './TeamCard';

export const TeamSection = ({ data }) => {
  if (!data) return null;

  const {
    sectionHeading,
    subheading,
    introduction,
    emptyMessage = 'No team profiles currently available.',
    specialityLabel,
    qualificationsLabel,
    members = [],
  } = data;

  return (
    <section className="relative bg-[#17231f] text-[#f2f0e9] py-24 sm:py-32 overflow-hidden">
      {/* Background atmosphere matching TeamPreview */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#456b53]/10 blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#8b7955]/10 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            {subheading && (
              <div className="flex items-center gap-4 mb-6">
                <span className="w-9 h-px bg-[#a9c4a6]" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#a9c4a6]">
                  {subheading}
                </span>
              </div>
            )}
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[74px] font-semibold uppercase tracking-[-0.055em] leading-[0.96]">
              {sectionHeading}
            </h2>
          </div>

          {introduction && (
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#d0d4cb]/70 leading-relaxed">
                {introduction}
              </p>
            </div>
          )}
        </div>

        {/* Team Members List */}
        <div className="space-y-8">
          {members.length > 0 ? (
            members.map((member, index) => (
              <TeamCard
                key={member.id || member.name}
                member={member}
                index={index}
                specialityLabel={specialityLabel}
                qualificationsLabel={qualificationsLabel}
              />
            ))
          ) : (
            <div className="text-center py-16 border border-white/15 bg-black/20">
              <p className="text-sm text-white/60">{emptyMessage}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
