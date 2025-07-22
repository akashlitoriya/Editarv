import React, { useMemo } from 'react'

const ProjectCard = ({ project }) => {
  const renderProject = useMemo(() => {
    if (!project.file_type || project.file_type === 'image') {
    return (<img src={project.gallery[0]?.url} alt={project.title} className='w-full h-40 object-cover rounded-lg' />)
  }
  return (
    <video src={project.gallery[0]?.url} poster={project.thumbnail} className='w-full h-40 object-cover rounded-lg' onMouseOver={()=>{} }/>
  )
  }, [project])
  return (
    <div>
      {renderProject}
    </div>
  )
}

export default ProjectCard;
