import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import ProjectSlider from "./ProjectSlider";

const ProjectAlbum = ({ project, onClose }) => {
  const [currentItem, setCurrentItem] = useState(0);
  const elementRef = useRef(null);

  const handleOutsideClick = (event) => {
    if (elementRef.current && !elementRef.current.contains(event.target)) {
      event.stopPropagation();
      onClose();
    }
  };

  // Function to handle slide change
  const handleSlideChange = (direction) => {
    if (direction === "next") {
      setCurrentItem((prev) => (prev + 1) % project.gallery.length);
    } else if (direction === "prev") {
      setCurrentItem((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
    }
  }
  return (
    <div 
      className="fixed top-0 left-0 min-w-screen w-full min-h-screen h-full flex justify-center items-center z-50"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 backdrop-blur-md" onClick={handleOutsideClick}></div>
      <motion.div 
        className="w-11/12 sm:w-fit sm:h-3/5 z-50 flex flex-col gap-3" 
        layoutId={`project-${project.project_Id}`} 
        ref={elementRef}
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside the content from closing
      >
        <ProjectSlider onSlideChange={handleSlideChange}>
          <div className="overflow-hidden rounded-lg h-4/5">
          {project.file_type === "image" || currentItem !== 0 ? (
            <img
              src={project.gallery[currentItem].url}
              alt={project.title}
              className="h-full w-full aspect-auto object-cover rounded-lg"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
            />
          ) : (
            <video
              src={project.gallery[currentItem].url}
              className="h-full w-full object-cover rounded-lg"
              autoPlay
              loop
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the video
            />
          )}
        </div>
        </ProjectSlider>
      </motion.div>
    </div>
  );
};

export default ProjectAlbum;
