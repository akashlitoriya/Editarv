import React, { useState } from 'react'

const useProjectHook = () => {
  const [galleryList, setGalleryList] = useState([]);

  const handleFormSubmit = (data) => {
    console.log("FORM DATA : ", data);
  }

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files);
    setGalleryList((prev) => {
      const allFiles = [...prev, ...files];
      // Remove duplicates based on file.name
      const uniqueFiles = allFiles.filter((file, idx, arr) =>
        arr.findIndex(f => f.name === file.name) === idx
      );
      return uniqueFiles;
    });
  };

  const removeGalleryItem = (name) => {
    //setGalleryList((prev) => prev.filter(file => file.name !== name));
  };

  return {
    galleryList,
    handleFormSubmit,
    handleGalleryChange,
    removeGalleryItem
  }
}

export default useProjectHook