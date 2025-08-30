import apiConnector from "@/utils/apiConnector";
import Apis from "@api/index";

export const createProject = async(data) => {
    return await apiConnector("POST", Apis.createProject, data);
}

export const getProjects = async(page = 1, limit = 10) => {
    const params = { page, limit };
    return await apiConnector("GET", Apis.fetchProjects, null, {}, params);
}

export const deleteProject = async (projectId) => {
    return await apiConnector("DELETE", `${Apis.fetchProjects}/${projectId}`);
}
