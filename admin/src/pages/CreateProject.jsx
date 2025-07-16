import ProjectForm from '@/components/Project/component/ProjectForm'
import ProjectPreview from '@/components/Project/component/ProjectPreview'
import useProjectHook from '@/components/Project/hook/useProjectHook'
import React from 'react'

const CreateProject = () => {
  const projectHookData = useProjectHook();
  
  return (
    <section className='bg-card px-4 py-4 sm:px-8 sm:py-5 sm:rounded-4xl rounded-xl sm:w-3/4 w-5/6 grid sm:grid-cols-2 grid-cols-1 sm:gap-5 gap-3'>
      <section>
        <ProjectPreview galleryList={projectHookData.galleryList} />
      </section>
      <ProjectForm projectHookData={projectHookData} />
    </section>
  )
}

export default CreateProject
