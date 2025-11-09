import React from 'react'
import { motion } from 'motion/react'
import ServiceImg from '@assets/services.avif'
import { SERVICES } from '@components/Services/constants'
import Cards from '@components/Services/Cards'

const Services = () => {
  return (
    <motion.div 
      className='w-full min-h-screen h-fit bg-black px-3'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img 
        src={ServiceImg} 
        alt="Services" 
        className="w-full h-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <section className='max-w-7xl mx-auto py-10 space-y-10'>
        <motion.h2 
          className='text-2xl md:text-3xl font-semibold text-center text-primary-yellow'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Our Services
        </motion.h2>
        <motion.div 
          className='grid grid-cols-1 md:grid-cols-3 gap-4 [perspective::1000px] [transform-style:preserve-3d]'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, staggerChildren: 0.1 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {
            SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <Cards service={service} />
              </motion.div>
            ))
          }
        </motion.div>
      </section>
    </motion.div>
  )
}

export default Services
