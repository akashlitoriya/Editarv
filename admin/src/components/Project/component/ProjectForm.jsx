import React from 'react'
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
import GallerySelector from './gallerySelector'
import { useForm, Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { getProjectLoading } from '@/components/Project/slice/selectors'
import { useSelector } from 'react-redux'

const ProjectForm = ({ projectHookData }) => {
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: {
      project_name: "",
      thumbnail: null,
      gallery: [],
      is_enabled: false,
      category: ""
    }
  });

  const { galleryList, handleFormSubmit, handleGalleryChange, removeGalleryItem} = projectHookData;
  const loading = useSelector(getProjectLoading);
  

  return (
    <form className='flex flex-col gap-3' onSubmit={handleSubmit(handleFormSubmit)}>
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
              <SelectItem value="cgi">CGI</SelectItem>
              <SelectItem value="motion-graphics">Motion Graphics</SelectItem>
            </SelectContent>
          </Select>
        )}
      />
      <div className='space-y-3'>
        <Label htmlFor="thumbnail">Thumbnail</Label>
        <Input type="file" id="thumbnail" placeholder="Thumbnail" accept="image/png, image/jpeg, image/jpg" {...register("thumbnail", { required: true })} />
        {errors.thumbnail && <span className='text-red-500 text-sm'>Thumbnail is required</span>}
      </div>
      <GallerySelector galleryList={galleryList} handleGalleryChange={handleGalleryChange} removeGalleryItem={removeGalleryItem}/>
      <Button className="w-full" variant="default" disabled={loading} type="submit">Submit</Button>
    </form>
  )
}

export default ProjectForm