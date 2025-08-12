import React from "react";
import { PROJECTS_CATEGORIES } from "@components/Projects/constants";
import ProjectsContainers from "@components/Projects/components/ProjectsContainers";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.1,
      duration: 0.3,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

const index = () => {
  return (
    <section className="min-h-screen w-full h-fit pt-20 pb-5 md:pt-28 bg-black">
      <motion.section
        className="flex flex-col gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {PROJECTS_CATEGORIES.map((category) => (
          <motion.div key={category.id} variants={itemVariants}>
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

export default index;
