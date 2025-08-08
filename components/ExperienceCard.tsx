import React from 'react';
import type { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className="mb-12 relative">
      <div className="absolute -left-[49px] top-1 h-4 w-4 rounded-full bg-primary-pink border-4 border-dark-bg"></div>
      <p className="text-sm font-semibold text-accent-gold mb-1">{experience.date}</p>
      <h3 className="text-xl font-bold text-white mb-1">{experience.title} · <span className="font-medium text-gray-300">{experience.company}</span></h3>
      <p className="text-gray-400 leading-relaxed mb-4">{experience.description}</p>
      <ul className="flex flex-wrap" aria-label="Technologies used">
        {experience.tags.map((tag) => (
          <li key={tag} className="mr-1.5 mt-2">
            <div className="flex items-center rounded-full bg-primary-pink/10 px-3 py-1 text-xs font-medium leading-5 text-primary-pink">
              {tag}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;