import React from "react";
import { TbPoint } from "react-icons/tb";
import { motion } from "motion/react";

const Cards = ({ service }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.98,
        filter:"blur(10px)"
      }}
      animate={{
        opacity: 1,
        scale: 1,
        filter:"blur(0px)"
      }}
      whileHover={{
        rotateX: 20,
        rotateY: 10,
        boxShadow: "0 25px 40px rgba(255, 255, 255, 0.3)",
        translateY: -20
      }}
      whileTap={{
        translateY: 200
      }}
      transition={{
        duration: 0.4,
        ease: "easeInOut"
      }}
      style={{
        translateZ:100
      }}
      className="group px-5 py-6 relative rounded-lg shadow space-y-3 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:shadow-lg"
    >
      {/* Background with pseudo-element for smooth transition */}
      <div className="absolute inset-0  bg-gradient-to-t from-neutral-950 to-neutral-800 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-200 to-neutral-50 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out rounded-lg h-full"></div>
      <div className="relative z-10">
        <div>
          <h1 className="text-xl font-semibold text-neutral-50 group-hover:text-neutral-900 transition-colors duration-500">
            {service.title}
          </h1>
          <p className="text-neutral-300 group-hover:text-neutral-700 transition-colors duration-500">
            {service.description}
          </p>
        </div>
        <ul className="space-y-1.5 text-neutral-300 group-hover:text-neutral-700 transition-colors duration-500 mt-3">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <TbPoint className="text-primary-yellow text-2xl group-hover:text-primary-yellow/80 transition-colors duration-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      {service.tag && (
        <div className="relative z-10 mx-auto w-fit px-3 py-2 rounded-lg bg-neutral-300 text-neutral-800 group-hover:bg-neutral-900 group-hover:text-neutral-300 transition-colors duration-500 text-center text-sm">
          {service.tag}
        </div>
      )}
    </motion.div>
  );
};

export default Cards;
