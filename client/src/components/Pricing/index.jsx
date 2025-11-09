import React from 'react'
import { motion } from 'motion/react'
import { PRICING } from '@components/Pricing/constants'
import Cards from '@components/Services/Cards'
import PriceImg from '@assets/pricing.avif'
import Contact from '../Contact'

const Pricing = () => {
  return (
    <motion.div 
      className='min-w-screen min-h-screen w-full h-fit bg-black pb-10 space-y-10'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img 
        src={PriceImg} 
        alt="Pricing" 
        className='w-full h-auto'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <section className='max-w-7xl mx-auto p-3 space-y-10'>
        <motion.h1 
          className='text-center text-2xl md:text-3xl text-primary-yellow'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Price Plans
        </motion.h1>
        <motion.div 
          className='grid grid-cols-1 md:grid-cols-3 gap-4 [perspective::1000px] [transform-style:preserve-3d]'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
            {
                PRICING.map((plan, index) => (
                    <motion.div
                      key={plan.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      viewport={{ once: true, amount: 0.3 }}
                    >
                      <Cards service={plan}/>
                    </motion.div>
                ))
            }
        </motion.div>
        
      </section>
    </motion.div>
  )
}

export default Pricing
