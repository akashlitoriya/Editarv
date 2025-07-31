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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.projects?.map((project) => (
          <ProjectCard
            project={project}
            key={project.project_Id}
            onClick={() => setCurrentCard(project)}
            cardClassname={isShowTitle ? " h-80" : "h-40"}
          />
        ))}
      </div>
    ),
    [data?.projects, isShowTitle]
  );
  return (
    <div className="w-full">
        { isShowTitle && (
            <h2 className="w-fit text-lg md:text-md uppercase border mx-auto px-4 py-2 rounded-lg bg-neutral-50 mb-10 font-semibold text-neutral-800">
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
