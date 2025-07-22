import React from 'react'
import { PROJECTS_CATEGORIES } from '@components/Projects/constants'
import ProjectsContainers from '@components/Projects/components/ProjectsContainers'

const index = () => {
  return (
    <section className='w-full h-full pt-20 md:pt-28 bg-black flex flex-col gap-6'>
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
