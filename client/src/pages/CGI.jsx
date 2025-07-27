import ProjectCategory from '@components/ProjectCategory'
import React from 'react'
import { useLocation } from 'react-router-dom'

const CGI = () => {
    const category = useLocation().pathname.split('/').pop();
    console.log(category);

  return (
    <div className='min-w-screen w-full min-h-screen bg-black pt-28 pb-5'>
        <div className='max-w-5/6 sm:max-w-7xl mx-auto'>
            <ProjectCategory category={{ key: category }}/>
        </div>
    </div>
  )
}

export default CGI
