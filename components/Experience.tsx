
import React from 'react';
import { EXPERIENCE } from '../constants';
import ExperienceCard from './ExperienceCard';

const Experience: React.FC = () => {
  return (
    <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-16 text-center">
            Work <span className="text-primary-pink">Experience</span>
        </h2>
        <div className="relative border-l-2 border-primary-pink/20 pl-10">
            {EXPERIENCE.map((exp, index) => (
                <ExperienceCard key={index} experience={exp} />
            ))}
        </div>
    </div>
  );
};

export default Experience;
