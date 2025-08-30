import ProjectTable from '@/components/Project/component/ProjectTable'
import useGetProject from '@/hooks/useGetProject';
import Pagination from '@/components/ui/Pagination';
import React from 'react'

const ListProjects = () => {
  const { allProjects, loading, errMsg, pagination, currentPage, handlePageChange, refreshProjects } = useGetProject();
  
  return (
    <section className='sm:w-3/4 w-5/6 space-y-4'>
      <ProjectTable 
        projects={allProjects} 
        loading={loading} 
        error={errMsg}
        onRefresh={refreshProjects}
      />
      
      {!loading && pagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={pagination.totalPages}
          total={pagination.total}
          limit={pagination.limit}
          onPageChange={handlePageChange}
          loading={loading}
        />
      )}
    </section>
  )
}

export default ListProjects