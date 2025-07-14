import React from 'react'
import { RxCross2 } from "react-icons/rx";

const FilePill = ({galleryList, removeGalleryItem}) => {
  return (
     <div className='flex flex-wrap gap-2'>
        {
            galleryList && galleryList.map((item) => (
                <div className='flex items-center gap-3 border rounded-full px-4 py-2'>
                    <p className='w-[40px] line-clamp-1'>{item.name}</p>
                    <RxCross2 onClick={removeGalleryItem(item.name)}/>
                </div>
            ))
        }
     </div>
  )
}

export default FilePill