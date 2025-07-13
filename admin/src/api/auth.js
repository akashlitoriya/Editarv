import apiConnector from "@utils/apiConnector";
import Apis from "@api/index";

export const login = async(data, handleError) => {
    try {
        return await apiConnector("POST", Apis.login, data);
    } catch (err) {
        if (handleError) {
            handleError(err);
        } else {
            console.log(err);
        }
    }
}