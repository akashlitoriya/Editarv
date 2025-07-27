import React, { useState } from "react";
import { motion } from "motion/react";
import ProjectSlider from "./ProjectSlider";

const ProjectAlbum = ({ project, onClose }) => {
  const [currentItem, setCurrentItem] = useState(0);
  const handleSlideChange = (direction) => {
    if (direction === "next") {
      setCurrentItem((prev) => (prev + 1) % project.gallery.length);
    } else if (direction === "prev") {
      setCurrentItem((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
    }
  }
  return (
    <div 
      className="fixed top-0 left-0 min-w-screen w-full min-h-screen h-full flex justify-center items-center"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 backdrop-blur-md z-20" onClick={onClose}></div>
      <motion.div className="w-11/12 sm:w-fit sm:h-3/5 z-20 flex flex-col gap-3" layoutId={`project-${project.project_Id}`}>
        <ProjectSlider onSlideChange={handleSlideChange}>
          <div className="overflow-hidden rounded-lg h-4/5 ">
          {project.file_type === "image" || currentItem !== 0 ? (
            <img
              src={project.gallery[currentItem].url}
              alt={project.title}
              className="h-full w-full aspect-auto object-cover rounded-lg"
            />
          ) : (
            <video
              src={project.gallery[currentItem].url}
              className="h-full w-full object-cover rounded-lg"
              autoPlay
              loop
            />
          )}
        </div>
        </ProjectSlider>
      </motion.div>
    </div>
  );
};

export default ProjectAlbum;
