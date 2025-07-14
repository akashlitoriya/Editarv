import ProjectForm from '@/components/Project/component/ProjectForm'
import React from 'react'

const CreateProject = () => {
  return (
    <section className='bg-card px-4 py-2 sm:px-8 sm:py-5 sm:rounded-4xl rounded-xl w-3/4 grid sm:grid-cols-2 grid-cols-1'>
      <section>
        section 1
      </section>
      <ProjectForm />
    </section>
  )
}

export default CreateProject
