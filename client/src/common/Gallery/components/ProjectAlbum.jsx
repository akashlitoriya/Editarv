import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectSlider from "./ProjectSlider";

const slideVariant = {
  enter: () => {
    return {
      opacity: 0
    };
  },
  center: {
    opacity: 1
  },
  exit: () => {
    return {
      opacity: 0
    };
  }
}

const ProjectAlbum = ({ project, onClose }) => {
  const [[page, direction], setPage] = useState([0, 0]);
  const elementRef = useRef(null);

  const handleOutsideClick = (event) => {
    if (elementRef.current && !elementRef.current.contains(event.target)) {
      event.stopPropagation();
      onClose();
    }
  };

  // Function to handle slide change
  const handleSlideChange = (direction) => {
    if (page == 0 && direction < 0) setPage([project.gallery.length - 1, direction]);
    else if (page == project.gallery.length - 1 && direction > 0) setPage([0, direction]);
    else setPage([page + direction, direction]);
  };
  return (
    <div className="fixed top-0 left-0 min-w-screen w-screen min-h-screen h-screen flex justify-center items-center z-50">
      <div
        className="absolute top-0 left-0 w-full h-full bg-black/50 backdrop-blur-md"
        onClick={handleOutsideClick}
      ></div>
      <motion.div
        className="z-50 flex flex-col gap-3  p-2 rounded-lg max-w-[80vw] sm:max-w-[60vw] max-h-[90vh]"
        layoutId={`project-${project.project_Id}`}
        ref={elementRef}
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside the content from closing
      >
        <ProjectSlider onSlideChange={handleSlideChange}>
          <div className="rounded-lg flex relative justify-center items-center overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              {project.file_type === "image" || page !== 0 ? (
                <motion.img
                  key={page}
                  src={project.gallery[page].url}
                  alt={project.title}
                  className="object-cover max-h-[80vh] rounded-lg"
                  onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
                  variants={slideVariant}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                />
              ) : (
                <motion.video
                  key={page}
                  src={project.gallery[page].url}
                  className="object-cover max-h-[80vh] rounded-lg"
                  autoPlay
                  loop
                  playsInline
                  onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the video
                  variants={slideVariant}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                />
              )}
            </AnimatePresence>
          </div>
        </ProjectSlider>
      </motion.div>
    </div>
  );
};

export default ProjectAlbum;
