
import React from 'react';
import { TECHNICAL_SKILLS, SOFT_SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <div className="container mx-auto px-6 max-w-5xl text-center">
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-16">
        My <span className="text-primary-pink">Capabilities</span>
      </h2>
      
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-2xl font-bold text-accent-gold mb-8">Technical Proficiencies</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TECHNICAL_SKILLS.map((skill) => (
              <div key={skill.name} className="bg-gray-500/10 p-4 rounded-lg flex items-center space-x-4">
                <span className="text-primary-pink">{skill.icon}</span>
                <span className="font-medium text-gray-200">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-accent-gold mb-8">Soft Skills</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SOFT_SKILLS.map((skill) => (
              <div key={skill.name} className="bg-gray-500/10 p-4 rounded-lg flex items-center space-x-4">
                <span className="text-primary-pink">{skill.icon}</span>
                <span className="font-medium text-gray-200">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
