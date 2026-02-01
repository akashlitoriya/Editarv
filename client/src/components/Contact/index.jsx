import React from 'react'
import { motion } from 'motion/react'
import { CONTACT_LINKS } from '@components/Contact/constants'
import ContactForm from '@components/Contact/components/ContactForm'

const Contact = () => {
  return (
    <motion.section 
      className='h-screen w-full flex justify-center items-center'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <section className='w-full max-w-lg mx-auto px-4 pt-20 pb-10 space-y-10'>
        <motion.div 
          className='space-y-3'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className='text-2xl md:text-3xl text-primary-yellow text-center uppercase'>Contact</h1>
          <p className='text-neutral-300 text-center uppercase'>Interested in working together?</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <ContactForm />
        </motion.div>

        <motion.section 
          className='w-full mx-auto flex flex-row justify-center gap-5'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {
            CONTACT_LINKS.map((link, index) => (
              <motion.a 
                href={link.link} 
                target='_blank' 
                rel='noopener noreferrer' 
                key={link.id} 
                className='block text-lg md:text-xl text-center text-neutral-300 hover:text-primary-yellow transition-all duration-200 p-3 md:p-4 rounded-full bg-neutral-800'
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <link.icon />
              </motion.a>
            ))
          }
        </motion.section>
      </section>
    </motion.section>
  )
}

export default Contact
