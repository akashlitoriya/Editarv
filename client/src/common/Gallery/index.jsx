import React, { useState, useCallback } from "react";
import ProjectEmptyState from "@/common/Gallery/components/ProjectEmptyState";
import ProjectCard from "@/common/Gallery/components/ProjectCard";
import { containerVariant } from "@/common/Gallery/animation"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom";

const ProjectAlbum = React.lazy(() =>
  import("@/common/Gallery/components/ProjectAlbum")
);

const Gallery = ({ data, isLoading, category_key, error, isFetchingNextPage=false, hasNextPage=false, ref=null, isShowTitle=false, infiniteScroll=false }) => {
  const [currentCard, setCurrentCard] = useState(null);
  const navigate = useNavigate();
  const renderCards = useCallback(
    () => (
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariant}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.3 }}
      >
        {data?.map((project) => (
          <ProjectCard
            project={project}
            key={project.project_Id}
            onClick={() => { if (isShowTitle) {setCurrentCard(project);} else { navigate(`/projects/${category_key}`)} }}
            cardClassname={isShowTitle ? " h-80" : "h-40"}
          />
        ))}
      </motion.div>
    ),
    [data, isShowTitle, navigate, category_key]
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
      { infiniteScroll && (
        <div ref={ref} className="text-white text-center my-4">
          {isFetchingNextPage
          ? 'Loading more...'
          : hasNextPage
          ? 'Scroll to load more'
          : 'No more projects'}
        </div>
      ) }
    </div>
  );
};

export default Gallery;
