import React from "react";
import {
  ExternalLink,
  Github,
  Server,
  Layers,
  Monitor,
  Megaphone,
  BookOpen,
} from "lucide-react";
import { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const categoryColors: Record<string, string> = {
  Backend:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "Full-Stack":
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Frontend:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Marketing:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  Tutorial:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

const categoryIcons: Record<string, React.ReactNode> = {
  Backend: (
    <Server className="w-10 h-10 text-purple-400 dark:text-purple-500 opacity-60" />
  ),
  "Full-Stack": (
    <Layers className="w-10 h-10 text-blue-400 dark:text-blue-500 opacity-60" />
  ),
  Frontend: (
    <Monitor className="w-10 h-10 text-green-400 dark:text-green-500 opacity-60" />
  ),
  Marketing: (
    <Megaphone className="w-10 h-10 text-orange-400 dark:text-orange-500 opacity-60" />
  ),
  Tutorial: (
    <BookOpen className="w-10 h-10 text-amber-400 dark:text-amber-500 opacity-60" />
  ),
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
}) => {
  return (
    <div
      className={`flex flex-col bg-white dark:bg-charcoal-900 rounded-xl border border-gray-200 dark:border-charcoal-700 shadow-sm hover:shadow-md hover:border-accent-500/40 transition-all duration-200 overflow-hidden ${
        featured ? "h-full" : ""
      }`}
    >
      {project.image ? (
        <div className="h-44 overflow-hidden bg-gray-100 dark:bg-charcoal-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="h-32 flex items-center justify-center bg-gray-50 dark:bg-charcoal-800 border-b border-gray-100 dark:border-charcoal-700">
          {categoryIcons[project.category]}
        </div>
      )}

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug">
            {project.title}
          </h3>
          <span
            className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${
              categoryColors[project.category] ?? ""
            }`}
          >
            {project.category}
          </span>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-1 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs bg-gray-100 dark:bg-charcoal-800 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.link || project.repo) && (
          <div className="flex gap-3 mt-auto">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent-500 hover:text-accent-600 font-medium transition-colors"
              >
                <ExternalLink size={14} /> Live
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-accent-500 font-medium transition-colors"
              >
                <Github size={14} /> Repo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
