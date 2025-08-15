import React from 'react'
import { PRICING } from '@components/Pricing/constants'
import Cards from '@components/Services/Cards'
import PriceImg from '@assets/pricing.avif'
import Contact from '../Contact'

const index = () => {
  return (
    <div className='min-w-screen min-h-screen w-full h-fit bg-black pb-10 space-y-10'>
      <img src={PriceImg} alt="Pricing" className='w-full h-auto' />
      <section className='max-w-7xl mx-auto p-3 space-y-10'>
        <h1 className='text-center text-2xl md:text-3xl text-primary-yellow'>Price Plans</h1>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 [perspective::1000px] [transform-style:preserve-3d]'>
            {
                PRICING.map((plan) => (
                    <Cards key={plan.id} service={plan}/>
                ))
            }
        </div>
        
      </section>
      <Contact />
    </div>
  )
}

export default index
