import apis from "@api/api";
import apiConnector from "@api/api_connector";

export const postContact = async (data) => {
    const url = apis.contact;
    return apiConnector(url, 'POST', data).then((response) => response.data);
}