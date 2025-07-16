import React from 'react'
import { IoMdAddCircle } from "react-icons/io";
import FilePill from './FilePill';

const GallerySelector = ({galleryList, handleGalleryChange, removeGalleryItem}) => {
  return (
    <div className='space-y-3'>
        <label>Gallery</label>
        <div>
            <label for="gallery-input">
                <IoMdAddCircle className='text-3xl hover:text-gray-600 text-accent-foreground'/>
                <input id="gallery-input" type="file" className='hidden' accept='image/png, image/jpeg, image/jpg, video/mp4' onChange={handleGalleryChange}></input>
            </label>
            <FilePill galleryList={galleryList} removeGalleryItem={removeGalleryItem}/>
        </div>
    </div>
  )
}

export default GallerySelector