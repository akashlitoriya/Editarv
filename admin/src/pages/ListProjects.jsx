import ProjectTable from '@/components/Project/component/ProjectTable'
import useGetProject from '@/hooks/useGetProject';
import React from 'react'

const ListProjects = () => {
  const { allProjects, loading, errMsg } = useGetProject();
  return (
    <section className='sm:w-3/4 w-5/6'>
      <ProjectTable projects={allProjects} loading={loading} error={errMsg} />
    </section>
  )
}

export default ListProjects