import apiConnector from "@/utils/apiConnector";
import Apis from "@api/index";

export const createProject = async(data, handleError) => {
    try {
        return await apiConnector("POST", Apis.createProject, data);
    } catch(err) {
        if(handleError){
            handleError(err);
        } else {
            console.log(err);
        }
    }
}