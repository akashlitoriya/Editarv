import React from 'react'
import { MdOutlineArrowOutward } from "react-icons/md";
import useContact from '@components/Contact/hooks/useContact';

const ContactForm = () => {
    const { email, setEmail, handleSubmit, isLoading } = useContact();
  return (
    <form className='w-full md:w-1/3 mx-auto bg-neutral-900 rounded-lg px-3 py-2 flex justify-between items-center'>
        <input 
          type='email' 
          placeholder='edvia@company.com' 
          className='text-neutral-100 focus:outline-none w-full bg-transparent' 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
        <button 
          type='submit' 
          className='text-neutral-900 bg-neutral-400 hover:bg-neutral-100 transition-all duration-200 cursor-pointer p-2 rounded-full text-lg' 
          onClick={handleSubmit} 
          disabled={isLoading}
        >
          <MdOutlineArrowOutward />
        </button>
    </form>
  )
}

export default ContactForm
