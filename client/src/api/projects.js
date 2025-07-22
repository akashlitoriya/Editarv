import apis from "@api/api";
import apiConnector from "@api/api_connector";

export const fetchProjects = async (categoryKey, page, pageSize) => {
    const url = apis.fetchProjects
    const params = {
        category: categoryKey,
        page: page,
        limit: pageSize,
        is_enabled: true
    }
    return apiConnector(url, 'GET', null, {}, params).then((response) => response.data);
}