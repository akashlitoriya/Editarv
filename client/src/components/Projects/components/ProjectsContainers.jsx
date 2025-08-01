import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@api/projects";
import Gallery from "@common/Gallery";

const ProjectsContainers = ({ category_key, category_name }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["projects", category_key],
    queryFn: () => fetchProjects(category_key, 1, 3),
  });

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
      <Gallery data={data?.projects || []} isLoading={isLoading} category_key={category_key} error={error}/>
    </section>
  );
};

export default ProjectsContainers;
