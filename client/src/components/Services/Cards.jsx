import React from 'react'
import { TbPoint } from "react-icons/tb";

const Cards = ({ service }) => {
  return (
    <div className='group px-5 py-6 bg-gradient-to-t from-neutral-950 to-neutral-800 hover:from-neutral-200 hover:to-neutral-50 transition-all duration-200 rounded-lg shadow space-y-3'>
      <div>
        <h1 className='text-xl font-semibold text-neutral-50 group-hover:text-neutral-900'>{service.title}</h1>
        <p className='text-neutral-300 group-hover:text-neutral-700'>{service.description}</p>
      </div>
      <ul className='space-y-1.5 text-neutral-300 group-hover:text-neutral-700'>
        {service.features.map((feature, index) => (
          <li key={index} className='flex items-center gap-2'>
            <TbPoint className='text-primary-yellow text-2xl group-hover:text-primary-yellow/80' />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      {
        service.tag && (
            <div className='mx-auto w-fit px-3 py-2 rounded-lg bg-neutral-300 text-neutral-800 group-hover:bg-neutral-900 group-hover:text-neutral-300 transition-all duration-200 text-center text-sm'>
                {service.tag}
            </div>
        )
      }
    </div>
  )
}

export default Cards
