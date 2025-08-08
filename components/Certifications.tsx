
import React from 'react';
import { CERTIFICATIONS } from '../constants';
import CertificationCard from './CertificationCard';

const Certifications: React.FC = () => {
  return (
    <div className="container mx-auto px-6 max-w-4xl">
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-16 text-center">
        Credentials & <span className="text-primary-pink">Certifications</span>
      </h2>
      <div className="space-y-8">
        {CERTIFICATIONS.map((cert) => (
          <CertificationCard key={cert.name} certification={cert} />
        ))}
      </div>
    </div>
  );
};

export default Certifications;
