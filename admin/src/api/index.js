const baseUrl = `${import.meta.env.VITE_BASE_URL}/api/v1`;

const Apis = {
    fetchProjects: `${baseUrl}/projects`,
    createProject: `${baseUrl}/projects`,
    deleteProject: `${baseUrl}/projects`,
    login: `${baseUrl}/auth/login`
}

export default Apis;