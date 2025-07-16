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

const ProjectTable = ({ 
  projects = [], 
  onEdit = () => {}, 
  onDelete = () => {}, 
  onView = () => {},
  loading = false 
}) => {
  
  const renderMedia = (item) => {
    if (!item) {
      return (
        <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
          <Image className="w-6 h-6 text-gray-400" />
        </div>
      );
    }

    // If it's a File object (from form)
    if (item instanceof File) {
      const url = URL.createObjectURL(item);
      if (item.type.startsWith('image/')) {
        return (
          <img 
            src={url} 
            alt="Preview" 
            className="w-12 h-12 object-cover rounded"
            onLoad={() => URL.revokeObjectURL(url)}
          />
        );
      } else if (item.type.startsWith('video/')) {
        return (
          <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center relative">
            <Video className="w-6 h-6 text-gray-600" />
          </div>
        );
      }
    }
    
    // If it's a URL string (from server)
    if (typeof item === 'string') {
      return (
        <img 
          src={item} 
          alt="Preview" 
          className="w-12 h-12 object-cover rounded"
        />
      );
    }
    
    // If it's an object with url/path property
    if (item.url || item.path) {
      return (
        <img 
          src={item.url || item.path} 
          alt="Preview" 
          className="w-12 h-12 object-cover rounded"
        />
      );
    }

    return (
      <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
        <Image className="w-6 h-6 text-gray-400" />
      </div>
    );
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
            <TableHead className="text-center">Thumbnail</TableHead>
            <TableHead className="text-center">Gallery Preview</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
      <TableBody>
        {projects.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-8 text-gray-500">
              No projects found
            </TableCell>
          </TableRow>
        ) : (
          projects.map((project, index) => (
            <TableRow key={project.id || index}>
              <TableCell className="font-medium">
                {project.name || project.project_name || 'Untitled Project'}
              </TableCell>
              <TableCell>
                {renderMedia(project.thumbnail)}
              </TableCell>
              <TableCell>
                {renderMedia(project.gallery?.[0] || project.galleryList?.[0])}
              </TableCell>
              <TableCell className="text-right">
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