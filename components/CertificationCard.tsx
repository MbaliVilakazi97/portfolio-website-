import React from 'react';
import type { Certification } from '../types';

interface CertificationCardProps {
  certification: Certification;
}

const CertificationCard: React.FC<CertificationCardProps> = ({ certification }) => {
  const content = (
      <div className="flex items-center space-x-6 p-6 bg-gray-500/5 hover:bg-gray-500/10 transition-colors duration-300 rounded-lg">
          <div>{certification.icon}</div>
          <div className="flex-grow">
              <h3 className="font-bold text-lg text-white">{certification.name}</h3>
              <p className="text-sm text-gray-400">{certification.issuer}</p>
          </div>
          {certification.url && (
              <div className="text-accent-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path>
                  </svg>
              </div>
          )}
      </div>
  );

  if (certification.url) {
    return (
      <a
        href={certification.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${certification.name} (opens in a new tab)`}
        className="block group"
      >
        {content}
      </a>
    );
  }

  return <div className="block">{content}</div>;
};

export default CertificationCard;