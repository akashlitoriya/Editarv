import React from 'react'

const ProjectEmptyState = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        <section className='w-full h-40 bg-gray-700 animate-pulse rounded-lg'></section>
        <section className='w-full h-40 bg-gray-700 animate-pulse rounded-lg'></section>
        <section className='w-full h-40 bg-gray-700 animate-pulse rounded-lg'></section>
        <section className='w-full h-40 bg-gray-700 animate-pulse rounded-lg'></section>
    </div>
  )
}

export default ProjectEmptyState
