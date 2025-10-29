// src/components/Projects.jsx
import React from 'react';
import data from '../data.json';

const Projects = () => {
  return (
    <section id="projects" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">My Projects</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.projects.map((project) => (
          <div key={project.id} className="group relative overflow-hidden rounded-2xl shadow-xl">
            <img
              src={project.image}
              alt={`Project ${project.id}`}
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-white text-lg font-bold">View Project</span>
            </div>
            {/* Orange border glow on hover */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-400 transition-all duration-300 shadow-glow opacity-0 group-hover:opacity-100"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
