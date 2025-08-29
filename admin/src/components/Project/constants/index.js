export const PROJECT_CATEGORY_LABEL = {
    'cgi': "CGI",
    'motion-graphics': "Motion Graphics",
    'video-editing': "Video Editing"
}

export const MODAL_PROPS = {
    delete: (handleCancel, handleDeleteProject) => ({
        heading: "Delete Project",
        subheading: "Deleting this project will remove all associated data. This action cannot be undone.",
        handleCancel: () => handleCancel(),
        handleSubmit: () => handleDeleteProject()
    })
} 