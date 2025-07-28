import React from 'react'
import { CONTACT_LINKS } from '@components/Contact/constants'
import ContactForm from '@components/Contact/components/ContactForm'

const Contact = () => {
  return (
    <section className='w-full min-w-screen h-fit min-h-screen bg-black'>
      <section className='max-w-7xl mx-auto px-4 pt-20 pb-10 space-y-10'>
        <div className='space-y-3'>
          <h1 className='text-2xl md:text-3xl text-primary-yellow text-center uppercase'>Contact</h1>
          <p className='text-neutral-300 text-center uppercase'>Interested in working together?</p>
        </div>

        <ContactForm />

        <section className='w-full md:w-1/3 mx-auto flex flex-row justify-between'>
          {
            CONTACT_LINKS.map((link) => (
              <a href={link.link} target='_blank' rel='noopener noreferrer' key={link.id} className='block text-lg md:text-xl text-center text-neutral-300 hover:text-primary-yellow transition-all duration-200 p-3 md:p-4 rounded-full bg-neutral-800'>
                <link.icon />
              </a>
            ))
          }
        </section>
      </section>
    </section>
  )
}

export default Contact
