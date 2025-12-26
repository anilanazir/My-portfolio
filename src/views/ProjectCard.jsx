import React from "react";

export default function ProjectCard({ project }) {
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="card max-w-3xl p-4 hover:scale-[1.02] cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-black/20">
        <h3 className="text-lg font-semibold">{project.title}</h3>

        <p className="text-sm text-gray-300 mt-4 ">{project.description}</p>

        <div className="mt-3 flex gap-2 flex-wrap text-xs">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-1 rounded-md text-gray-200 bg-[rgba(255,255,255,0.03)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1 rounded-md text-sm border border-white/10 hover:bg-accent"
          >
            Live
          </a>

          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1 rounded-md text-sm border border-white/10 hover:bg-accent"
          >
            Code
          </a>
        </div>
      </div>
    </a>
  );
}
