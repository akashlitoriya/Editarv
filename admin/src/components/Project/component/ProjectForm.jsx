import React, { useState, useEffect, useRef } from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import GallerySelector from '@/components/Project/component/GallerySelector'
import { useForm, Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { getProjectLoading } from '@/components/Project/slice/selectors'
import { useSelector } from 'react-redux'

const ProjectForm = ({ projectHookData }) => {
  const [fileType, setFileType] = useState(null);
  const [showGallery, setShowGallery] = useState(false);
  
  const { register, handleSubmit, control, formState: { errors }, watch, reset } = useForm({
    defaultValues: {
      project_name: "",
      thumbnail: null,
      gallery: [],
      is_enabled: false,
      category: "",
      mainFile: null
    }
  });

  const { galleryList, handleFormSubmit, handleGalleryChange, removeGalleryItem} = projectHookData;
  const loading = useSelector(getProjectLoading);
  const mainFile = watch('mainFile');
  
  // Detect file type when mainFile changes
  useEffect(() => {
    if (mainFile && mainFile.length > 0) {
      const file = mainFile[0];
      const isVideo = file.type.startsWith('video/');
      setFileType(isVideo ? 'video' : 'image');
      setShowGallery(true);
    } else {
      setFileType(null);
      setShowGallery(false);
    }
  }, [mainFile]);

  // Store previous main file for comparison
  const prevMainFileRef = useRef(null);

  // Handle adding the main file to gallery only when it changes from previous value
  useEffect(() => {
    if (mainFile && mainFile.length > 0) {
      const fileToAdd = mainFile[0];
      
      // Only process if the file is different from the previous one
      if (prevMainFileRef.current !== fileToAdd.name) {
        prevMainFileRef.current = fileToAdd.name;
        
        // Only add to gallery if this file isn't already there
        const isFileAlreadyInGallery = galleryList.some(file => file.name === fileToAdd.name);
        if (!isFileAlreadyInGallery) {
          // Add file to gallery
          handleGalleryChange({ target: { files: mainFile } });
        }
      }
    }
  }, [mainFile, galleryList, handleGalleryChange]);
  

  return (
    <form className='flex flex-col gap-3' onSubmit={handleSubmit((data) => handleFormSubmit(data, reset))}>
      <div className='flex justify-between items-center'>
        <h1 className='text-center font-bold sm:text-2xl text-lg'>Create Project</h1>
        <Controller
          name='is_enabled'
          control={control}
          render={({ field }) => (
            <Switch className='[&_[data-slot=thumb]]:bg-gray-800' checked={field.value} onCheckedChange={field.onChange} />
          )}
        />
      </div>
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="project_name">Project Name</Label>
        <Input type="text" id="project_name" placeholder="Project Name" {...register("project_name", { required: true })} />
        {errors.project_name && <span className='text-red-500 text-sm'>Project name is required</span>}
      </div>
      <Controller
        name='category'
        control={control}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="video-editing">Video Editing</SelectItem>
              <SelectItem value="personal-projects">Personal Projects</SelectItem>
              <SelectItem value="motion-graphics">Motion Graphics</SelectItem>
            </SelectContent>
          </Select>
        )}
      />
      
      {/* Main File Input for Image/Video */}
      <div className='space-y-3'>
        <Label htmlFor="mainFile">Upload Media (Image or Video)</Label>
        <Input 
          type="file" 
          id="mainFile" 
          placeholder="Upload Image or Video" 
          accept="image/png, image/jpeg, image/jpg, video/mp4, video/mpeg, video/quicktime" 
          {...register("mainFile", { required: true })}
        />
        {errors.mainFile && <span className='text-red-500 text-sm'>Main media file is required</span>}
      </div>
      
      {/* Thumbnail Input - Only visible for video files */}
      {fileType === 'video' && (
        <div className='space-y-3'>
          <Label htmlFor="thumbnail">Thumbnail</Label>
          <Input 
            type="file" 
            id="thumbnail" 
            placeholder="Thumbnail" 
            accept="image/png, image/jpeg, image/jpg" 
            {...register("thumbnail", { required: fileType === 'video' })} 
          />
          {errors.thumbnail && <span className='text-red-500 text-sm'>Thumbnail is required for videos</span>}
        </div>
      )}
      
      {/* Gallery Selector - Only visible after a main file is selected */}
      {showGallery && (
        <GallerySelector 
          galleryList={galleryList} 
          handleGalleryChange={handleGalleryChange} 
          removeGalleryItem={removeGalleryItem}
        />
      )}
      
      <Button className="w-full" variant="default" disabled={loading} type="submit">Submit</Button>
    </form>
  )
}

export default ProjectForm