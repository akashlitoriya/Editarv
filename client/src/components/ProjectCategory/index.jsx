import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { fetchProjects } from '@api/projects';
import Gallery from '@/common/Gallery';

const ProjectCategory = ({ category }) => {
    const { data, isLoading, error } = useQuery({
        queryKey: [category.key],
        queryFn: () => fetchProjects(category.key, 1, 10)
    });
  return (
    <Gallery data={data} isLoading={isLoading} error={error} isShowTitle={true} category_key={category.key}/>
  )
}

export default ProjectCategory;
