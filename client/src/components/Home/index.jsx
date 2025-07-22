import React from 'react'
import { motion } from 'motion/react'

const index = () => {
  return (
    <div className='w-full h-full bg-black pt-16 flex flex-col items-center justify-center gap-6 z-0'>
      <motion.h1
        initial={{
          filter: "drop-shadow(0 0 0px #fff)"
        }} 
        animate={{
          filter: "drop-shadow(0 0 5px #fff)"
        }}
        transition={{
          duration: 2,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        className='sm:text-8xl text-6xl text-white tracking-wider uppercase'
        style={{ zIndex: 0 }}
      >
        Editarv
      </motion.h1>
      <p className='text-primary-yellow text-sm sm:text-lg uppercase' style={{ zIndex: 0 }}>
        Motion and 3D works
      </p>
    </div>
  )
}

export default index
