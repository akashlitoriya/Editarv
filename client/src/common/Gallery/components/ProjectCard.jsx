import React, { useMemo } from 'react'
import { motion } from 'motion/react'
import { itemVariant } from '../animation'

const ProjectCard = ({ project, onClick, cardClassname }) => {
  const renderProject = useMemo(() => {
    if (!project.file_type || project.file_type === 'image') {
    return (<img src={project.gallery[0]?.url} alt={project.title} className='w-full h-full object-cover rounded-lg' />)
  }
  return (
    <video src={project.gallery[0]?.url} poster={project.thumbnail} className='w-full h-full object-cover rounded-lg' />
  )
  }, [project])
  return (
    <motion.div variants={itemVariant} initial="hidden" animate="visible" transition={{ duration: 0.3 }} onClick={onClick} className={`cursor-pointer ${cardClassname} transition-transform duration-200 relative group`} layoutId={`project-${project.project_Id}`}>
      {renderProject}
      <div className="absolute inset-0 group-hover:bg-black/50 rounded-lg transition-all duration-300">
        <h2 className="absolute bottom-2 left-3 text-neutral-300  opacity-0 group-hover:opacity-100 transition-opacity duration-300">{project.name}</h2>
      </div>
      
    </motion.div>
  )
}

export default ProjectCard;
