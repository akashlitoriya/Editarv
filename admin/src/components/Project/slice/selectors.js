const getProjectLoading = (state) => state.project.loading;
const getErrorMessage = (state) => state.project.errMsg;
const getProjectDetails = (state) => state.project.projectDetails;

export {
    getProjectLoading,
    getErrorMessage,
    getProjectDetails
}