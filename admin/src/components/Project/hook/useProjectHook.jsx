import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createNewProject } from "../slice";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router";

const useProjectHook = () => {
  const [galleryList, setGalleryList] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleFormSubmit = (data, formMethods) => {
    console.log("DATA : ", data);
    const toastId = toast.loading("Project Creation in progress...");
    const formData = new FormData();
    formData.append("is_enabled", data.is_enabled);
    formData.append("name", data.project_name);
    formData.append("category", data.category);
    // If thumbnail is a File, append as binary
    if (data.thumbnail && data.thumbnail) {
      formData.append("thumbnail", data.thumbnail[0], data.thumbnail[0].name);
    }
    // Append each gallery file as binary
    galleryList.forEach((file) => {
      formData.append("gallery", file, file.name);
    });
    dispatch(createNewProject(formData))
      .unwrap()
      .then(() => {
        toast.success("Project created successfully");
        
        // Reset form fields
        if (formMethods && typeof formMethods === 'function') {
          formMethods();
        }
        
        // Clear gallery list
        setGalleryList([]);
        
        toast.dismiss(toastId);
      })
      .catch((err) => {
        toast.dismiss(toastId);
        toast.error(err?.data?.message);
        if (err.status == 401) {
          navigate("/login");
        }
      });
  };

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files);
    setGalleryList((prev) => {
      const allFiles = [...prev, ...files];
      // Remove duplicates based on file.name
      const uniqueFiles = allFiles.filter(
        (file, idx, arr) => arr.findIndex((f) => f.name === file.name) === idx
      );
      return uniqueFiles;
    });
  };

  const removeGalleryItem = (name) => {
    setGalleryList((prev) => prev.filter((file) => file.name !== name));
  };

  // Dedicated function to reset the form state
  const resetForm = (formMethods) => {
    if (formMethods && typeof formMethods === 'function') {
      formMethods();
    }
    setGalleryList([]);
  };

  return {
    galleryList,
    handleFormSubmit,
    handleGalleryChange,
    removeGalleryItem,
    resetForm,
  };
};

export default useProjectHook;
