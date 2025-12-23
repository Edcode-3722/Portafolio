import React from 'react';

const ProjectCard = ({ year, title, type, image }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-video mb-4 overflow-hidden rounded-3xl bg-gray-100 dark:bg-zinc-900 border border-transparent dark:border-zinc-800 transition-all group-hover:scale-[1.02]">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-500 font-mono">{year}</span>
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold dark:text-white group-hover:underline">{title}</h3>
          <span className="text-xl">↗</span>
        </div>
        <p className="text-sm text-gray-500">{type}</p>
      </div>
    </div>
  );
};

export default ProjectCard;