import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects, featuredProjects } from "../data/projects";
import { Layers } from "lucide-react";

type Filter =
  | "All"
  | "Backend"
  | "Full-Stack"
  | "Frontend"
  | "Marketing"
  | "Tutorial";
const filters: Filter[] = [
  "All",
  "Backend",
  "Full-Stack",
  "Frontend",
  "Marketing",
  "Tutorial",
];

const ProjectsPage: React.FC = () => {
  const [active, setActive] = useState<Filter>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Projects
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl">
            A selection of backend systems, full-stack apps, and marketing sites
            built over 4+ years of professional work (since 2023).
          </p>
        </div>

        {/* Featured */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <Layers size={18} className="text-accent-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Featured Projects
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        </div>

        {/* All other projects */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              All Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`text-sm px-4 py-1.5 rounded-full border font-medium transition-colors ${
                  active === f
                    ? "bg-accent-500 border-accent-500 text-white"
                    : "border-gray-300 dark:border-charcoal-600 text-gray-600 dark:text-gray-300 hover:border-accent-500 hover:text-accent-500"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 dark:text-gray-500 py-12">
              No projects in this category.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
