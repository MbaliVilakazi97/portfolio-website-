
import React from 'react';
import { PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';

const Projects: React.FC = () => {
  return (
    <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-16 text-center">
            Featured <span className="text-primary-pink">Projects</span>
        </h2>
        <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
        ))}
        </div>
    </div>
  );
};

export default Projects;
