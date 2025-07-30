import React from 'react'
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { motion } from 'motion/react';

const buttonVariants = {
    hidden: { opacity: 0 },
    visible: (custom) => ({
        opacity: 1,
        transition: {
            delay: custom * 0.2,
            duration: 0.5,
            ease: "easeInOut"
        }
    })
}

const ProjectSlider = ({children, onSlideChange}) => {
  return (
    <div className='w-full h-full flex items-center justify-center text-neutral-50 gap-1 sm:gap-4 z-50'>
        <motion.button 
          onClick={(event) => {event.stopPropagation(); onSlideChange(-1)}}
          variants={buttonVariants} 
          initial="hidden" 
          animate="visible"
          custom={2} 
          className='p-1 sm:p-2 border border-neutral-50 rounded-full cursor-pointer hover:bg-neutral-50 hover:text-neutral-800 transition-all duration-150'
        >
          <IoIosArrowBack />
        </motion.button>
        {children}
        <motion.button 
          onClick={(event) => {event.stopPropagation(); onSlideChange(1)}}
          variants={buttonVariants} 
          initial="hidden" 
          animate="visible"
          custom={2} 
          className='p-1 sm:p-2 border border-neutral-50 rounded-full cursor-pointer hover:bg-neutral-50 hover:text-neutral-800 transition-all duration-150'
        >
          <IoIosArrowForward />
        </motion.button>
    </div>
  )
}

export default ProjectSlider
