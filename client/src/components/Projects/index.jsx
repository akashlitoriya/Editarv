import React from "react";
import { PROJECTS_CATEGORIES } from "@components/Projects/constants";
import ProjectsContainers from "@components/Projects/components/ProjectsContainers";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
  },
};

const Projects = () => {
  return (
    <section className="min-h-screen w-full h-fit pt-20 pb-5 md:pt-28 bg-black">
      <motion.section
        className="flex flex-col gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.3 }}
      >
        {PROJECTS_CATEGORIES.map((category) => (
          <motion.div key={category.id} variants={containerVariants}>
            <ProjectsContainers
              category_key={category.key}
              category_name={category.name}
            />
          </motion.div>
        ))}
      </motion.section>
    </section>
  );
};

export default Projects;
