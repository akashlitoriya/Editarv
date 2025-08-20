import React from 'react'
import { Table, TableBody, TableHeader, TableHead, TableCell, TableRow } from '@/components/ui/table'
import { MoreHorizontal, Image, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PROJECT_CATEGORY_LABEL } from '../constants'

const ProjectTable = ({ 
  projects = [], 
  onEdit = () => {}, 
  onDelete = () => {}, 
  onView = () => {},
  loading = false 
}) => {
  
  const renderMedia = (item, fileType) => {
    if (!item) {
      return (
        <div className="w-fit mx-auto">
          <Image className="w-6 h-6 text-gray-400" />
        </div>
      );
    }
    if (fileType === "video") {
      return (
        <div className="w-fit mx-auto">
          <video src={item.url} className="h-12 rounded" />
        </div>
      );
    }
    return (
      <div className='w-fit mx-auto'>
        <img src={item.url} className='h-12 rounded' />
      </div>
    )
  };

  const ActionMenu = ({ project }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onView(project)}>
          View project
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(project)}>
          Edit project
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          className="text-red-600"
          onClick={() => onDelete(project)}
        >
          Delete project
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  if (loading) {
    return (
      <Table className="w-full bg-accent rounded">
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">Project Name</TableHead>
            <TableHead className="text-center">Thumbnail</TableHead>
            <TableHead className="text-center">Gallery Preview</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[...Array(3)].map((_, index) => (
            <TableRow key={index}>
              <TableCell>
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
              </TableCell>
              <TableCell>
                <div className="w-12 h-12 bg-gray-200 rounded animate-pulse"></div>
              </TableCell>
              <TableCell>
                <div className="w-12 h-12 bg-gray-200 rounded animate-pulse"></div>
              </TableCell>
              <TableCell>
                <div className="h-8 w-8 bg-gray-200 rounded animate-pulse ml-auto"></div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }    return (
      <Table className="w-full bg-accent rounded">
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">Project Name</TableHead>
            <TableHead className="text-center">Project Category</TableHead>
            <TableHead className="text-center">Gallery Preview</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
      <TableBody>
        {projects.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="text-center py-8 text-gray-500">
              No projects found
            </TableCell>
          </TableRow>
        ) : (
          projects.map((project, index) => (
            <TableRow key={project.id || index}>
              <TableCell className="font-medium">
                <span>{project.name || project.project_name || 'Untitled Project'}</span>
                <span className={`text-xs ml-2 px-2 py-0.5 rounded-full border ${project.is_enabled ? 'border-green-500 bg-green-100 text-green-800' : 'border-yellow-500 bg-yellow-100 text-yellow-800'}`}>{project.is_enabled ? 'Live': 'Draft'}</span>
              </TableCell>
              <TableCell className="text-center">
                {PROJECT_CATEGORY_LABEL[project.category] ? PROJECT_CATEGORY_LABEL[project.category] : project.category.toUpperCase()}
              </TableCell>
              <TableCell className="text-center">
                {renderMedia(project.gallery?.[0], project.file_type)}
              </TableCell>
              <TableCell className="object-center">
                <ActionMenu project={project} />
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}

export default ProjectTable