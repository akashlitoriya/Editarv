const BASE_URL = import.meta.env.VITE_BASE_URL + '/api/v1';

const apis = {
    fetchProjects: `${BASE_URL}/projects`,
    contact: `${BASE_URL}/contact`
}
export default apis;