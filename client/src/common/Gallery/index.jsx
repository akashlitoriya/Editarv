import React, { useState, useCallback } from "react";
import ProjectEmptyState from "@/common/Gallery/components/ProjectEmptyState";
import ProjectCard from "@/common/Gallery/components/ProjectCard";

const ProjectAlbum = React.lazy(() =>
  import("@/common/Gallery/components/ProjectAlbum")
);

const Gallery = ({ data, isLoading, category_key, error, isShowTitle=false }) => {
  const [currentCard, setCurrentCard] = useState(null);
  const renderCards = useCallback(
    () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.projects?.map((project) => (
          <ProjectCard
            project={project}
            key={project.project_Id}
            onClick={() => setCurrentCard(project)}
            cardClassname={" "}
          />
        ))}
      </div>
    ),
    [data?.projects]
  );
  return (
    <div>
        { isShowTitle && (
            <h2 className="text-primary-yellow text-sm md:text-md uppercase mb-4">
                {category_key}
            </h2>
        )}
      {currentCard && (
        <ProjectAlbum
          project={currentCard}
          onClose={() => setCurrentCard(null)}
        />
      )}
      {isLoading ? <ProjectEmptyState /> : renderCards()}
    </div>
  );
};

export default Gallery;
