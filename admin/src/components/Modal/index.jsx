import React from 'react'
import { Button } from '../ui/button'

const Modal = ({showModal, heading=null, subheading, handleCancel, handleSubmit}) => {
  if(!showModal || !heading) return null;
  return (
    <div className='fixed top-0 left-0 min-w-screen min-h-screen backdrop-blur-sm flex justify-center items-center'>
      <div className='max-w-sm w-full bg-white rounded-lg shadow-lg p-6 divide-y-2'>
        <div className='space-y-2 pb-2'>
            <h1 className='text-xl font-semibold text-red-600'>{heading}</h1>
            <p className='text-sm text-red-800'>{subheading}</p>
        </div>
        <div className='pt-2 space-x-2'>
            <Button variant="secondary" className={"cursor-pointer"} onClick={handleCancel}>Cancel</Button>
            <Button variant="destructive" className={"cursor-pointer"} onClick={handleSubmit}>Submit</Button>
        </div>
      </div>
    </div>
  )
}

export default Modal;
