import React from 'react';
import { aboutData } from '../../data/aboutData';

// Modular About Components
import AboutHero from '../../components/about/AboutHero';
import OurExperience from '../../components/about/OurExperience';
import Qualifications from '../../components/about/Qualifications';
import PeopleBehindName from '../../components/about/PeopleBehindName';
import TeamSection from '../../components/about/TeamSection';
import MoreThanQualifications from '../../components/about/MoreThanQualifications';

export const About = () => {
  return (
    <div className="flex flex-col bg-[#07111c]">
      {/* A. Page Introduction */}
      <AboutHero data={aboutData.introduction} />

      {/* B. Our Experience */}
      <OurExperience data={aboutData.experience} />

      {/* C. Qualified to Lead */}
      <Qualifications data={aboutData.qualifiedToLead} />

      {/* D. The People Behind the Name */}
      <PeopleBehindName data={aboutData.peopleBehindName} />

      {/* E. Our Team */}
      <TeamSection data={aboutData.team} />

      {/* F. More Than Qualifications */}
      <MoreThanQualifications data={aboutData.moreThanQualifications} />
    </div>
  );
};

export default About;
