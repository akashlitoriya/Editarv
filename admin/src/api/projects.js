import apiConnector from "@/utils/apiConnector";
import Apis from "@api/index";

export const createProject = async(data) => {
    return await apiConnector("POST", Apis.createProject, data);
}