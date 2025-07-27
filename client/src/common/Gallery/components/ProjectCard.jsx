import React, { useMemo } from 'react'
import { motion } from 'motion/react'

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
    <motion.div onClick={onClick} className={`cursor-pointer ${cardClassname}`} layoutId={`project-${project.project_Id}`}>
      {renderProject}
    </motion.div>
  )
}

export default ProjectCard;
