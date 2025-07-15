import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { createNewProject } from '../slice';

const useProjectHook = () => {
  const [galleryList, setGalleryList] = useState([]);
  const dispatch = useDispatch();

  const handleFormSubmit = (data) => {
    const formData = new FormData;
    formData.append("is_enabled", data.is_enabled);
    formData.append("project_name", data.project_name);
    formData.append("category", data.category);
    galleryList.unshift(data.thumbnail[0]);
    formData.append("gallery", galleryList);
    dispatch(createNewProject(formData));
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
    setGalleryList((prev) => prev.filter(file => file.name !== name));
  };

  return {
    galleryList,
    handleFormSubmit,
    handleGalleryChange,
    removeGalleryItem
  }
}

export default useProjectHook