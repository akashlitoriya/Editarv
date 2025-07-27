import React from 'react'
import { PROJECTS_CATEGORIES } from '@components/Projects/constants'
import ProjectsContainers from '@components/Projects/components/ProjectsContainers'

const index = () => {
  return (
    <section className='min-h-screen w-full h-fit pt-20 pb-5 md:pt-28 bg-black flex flex-col gap-6'>
      {
        PROJECTS_CATEGORIES.map((category) => (
          <ProjectsContainers 
            key={category.id}
            category_key={category.key}
            category_name={category.name}
          />
        ))
      }
    </section>
  )
}

export default index
