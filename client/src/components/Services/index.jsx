import React from 'react'
import ServiceImg from '@assets/services.avif'
import { SERVICES } from '@components/Services/constants'
import Cards from '@components/Services/Cards'

const Services = () => {
  return (
    <div className='w-full min-h-screen h-fit bg-black px-3'>
      <img src={ServiceImg} alt="Services" className="w-full h-auto" />
      <section className='max-w-7xl mx-auto py-10 space-y-10'>
        <h2 className='text-2xl md:text-3xl font-semibold text-center text-primary-yellow'>Our Services</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 [perspective::1000px] [transform-style:preserve-3d]'>
          {
            SERVICES.map((service) => (
              <Cards key={service.id} service={service} />
            ))
          }
        </div>
      </section>
    </div>
  )
}

export default Services
