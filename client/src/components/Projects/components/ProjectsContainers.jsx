import React, { useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@api/projects";
import ProjectEmptyState from "@components/Projects/components/ProjectEmptyState";
import ProjectCard from "./ProjectCard";

const ProjectsContainers = ({ category_key, category_name }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["projects", category_key],
    queryFn: () => fetchProjects(category_key, 1, 4),
  });

  const renderCards = useCallback(
    () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.projects?.map((project) => (
          <Link
            to={`/projects/${category_key}/${project.slug}`}
            key={project.id}
            className="w-full h-full"
          >
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>
    ),
    [data?.projects, category_key]
  );

  return (
    <section className="w-full max-w-7xl mx-auto px-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-primary-yellow text-sm md:text-md uppercase">
          {category_name}
        </h2>
        <Link
          to={`/projects/${category_key}`}
          className="text-white text-xs uppercase hover:text-primary-yellow transition-all duration-200"
        >
          View All
        </Link>
      </div>
      {isLoading ? <ProjectEmptyState /> : renderCards()}
    </section>
  );
};

export default ProjectsContainers;
