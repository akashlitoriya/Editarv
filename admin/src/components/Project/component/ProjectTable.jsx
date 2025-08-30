import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableHeader,
  TableHead,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROJECT_CATEGORY_LABEL } from "../constants";
import GalleryModal from "./GalleryModal";
import { RiDeleteBin2Line } from "react-icons/ri";
import Modal from "@/components/Modal";
import { useDispatch } from "react-redux";
import { removeProject } from "@/components/Project/slice/index"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ProjectTable = ({ projects = [], loading = false, onRefresh = null }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [modalState, setModalState] = useState({
    isVisible: false,
    galleryItem: null,
    fileType: null,
    position: { x: 0, y: 0 },
  });
  const [hideTimeout, setHideTimeout] = useState(null);
  const [deleteModalProps, setDeleteModalProps] = useState({});

  const handleGalleryHover = (event, galleryItem, fileType) => {
    if (!galleryItem) return;

    // Clear any existing timeout
    if (hideTimeout) {
      clearTimeout(hideTimeout);
      setHideTimeout(null);
    }

    const rect = event.currentTarget.getBoundingClientRect();
    setModalState({
      isVisible: true,
      galleryItem,
      fileType,
      position: {
        x: rect.left + rect.width / 2,
        y: rect.top - 10,
      },
    });
  };

  const handleGalleryLeave = () => {
    // Add a delay before hiding the modal
    const timeout = setTimeout(() => {
      setModalState((prev) => ({ ...prev, isVisible: false }));
    }, 300); // 300ms delay
    setHideTimeout(timeout);
  };

  const handleModalEnter = () => {
    // Clear the timeout if user hovers over the modal
    if (hideTimeout) {
      clearTimeout(hideTimeout);
      setHideTimeout(null);
    }
  };

  const handleModalLeave = () => {
    setModalState((prev) => ({ ...prev, isVisible: false }));
  };

  const handleDelete = (project) => {
    setDeleteModalProps({
      isVisible: true,
      project,
    });
  };  

  const handleDeleteConfirm = () => {
    const toastId = toast.loading("Deleting project...");
    if (deleteModalProps.project) {
      dispatch(removeProject(deleteModalProps.project.project_Id))
        .unwrap()
        .then(() => {
          toast.dismiss(toastId);
          toast.success("Project deleted successfully");
          // Refresh the projects list if callback provided
          if (onRefresh) {
            onRefresh();
          }
        })
        .catch((err) => {
          toast.dismiss(toastId);
          if (err.status === 401) {
            toast.error("Session expired. Please login again.");
            navigate("/login");
          } else {
            toast.error(err?.data?.message || "Failed to delete project");
          }
        });
    }
    setDeleteModalProps({ isVisible: false, project: null });
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
    };
  }, [hideTimeout]);

  const renderMedia = (item, fileType) => {
    if (!item) {
      return (
        <div className="w-fit mx-auto">
          <Image className="w-6 h-6 text-gray-400" />
        </div>
      );
    }

    const mediaElement =
      fileType === "video" ? (
        <div className="w-fit mx-auto">
          <video src={item.url} className="h-12 rounded" />
        </div>
      ) : (
        <div className="w-fit mx-auto">
          <img src={item.url} className="h-12 rounded" />
        </div>
      );

    return (
      <div
        className="cursor-pointer transition-all duration-200 hover:scale-105 rounded-lg relative group"
        onMouseEnter={(e) => handleGalleryHover(e, item, fileType)}
        onMouseLeave={handleGalleryLeave}
        title="Hover to preview gallery"
      >
        {mediaElement}
      </div>
    );
  };

  const ActionMenu = ({ project }) => (
    <div>
      <Button className={"cursor-pointer"} variant="ghost" onClick={() => handleDelete(project)}>
        <RiDeleteBin2Line className="text-red-600 text-3xl" />
      </Button>
    </div>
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
  }
  return (
    <>
      <GalleryModal
        galleryItem={modalState.galleryItem}
        fileType={modalState.fileType}
        isVisible={modalState.isVisible}
        position={modalState.position}
        onMouseEnter={handleModalEnter}
        onMouseLeave={handleModalLeave}
      />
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
                  <span>
                    {project.name || project.project_name || "Untitled Project"}
                  </span>
                  <span
                    className={`text-xs ml-2 px-2 py-0.5 rounded-full border ${
                      project.is_enabled
                        ? "border-green-500 bg-green-100 text-green-800"
                        : "border-yellow-500 bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {project.is_enabled ? "Live" : "Draft"}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  {PROJECT_CATEGORY_LABEL[project.category]
                    ? PROJECT_CATEGORY_LABEL[project.category]
                    : project.category.toUpperCase()}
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
      <Modal
        showModal={deleteModalProps.isVisible}
        heading="Confirm Deletion"
        subheading={`Are you sure you want to delete the project "${deleteModalProps.project?.name}"?`}
        handleCancel={() => setDeleteModalProps({ isVisible: false })}
        handleSubmit={() => handleDeleteConfirm(deleteModalProps.project)}
      />
    </>
  );
};

export default ProjectTable;
