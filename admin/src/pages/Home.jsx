import React from 'react'
import { tabs } from '@/constants/constants'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className='grid grid-cols-2 gap-3'>
      {
        tabs && tabs.map((item) => (
          <Button className='h-fit w-full px-5 py-3' variant='secondary' onClick={()=>navigate(item.redirect)}>
            <div className='flex flex-col justify-center items-center gap-3 '>
              <item.icon className='text-5xl' />
              {item.title}
            </div>
          </Button>
        ))
      }
    </div>
  )
}

export default Home