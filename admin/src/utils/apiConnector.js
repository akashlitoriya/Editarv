import axios from 'axios';

const axiosInstance = axios.create();

// Add request interceptor to include authentication token
axiosInstance.interceptors.request.use(
    (config) => {
        // Get token from localStorage or cookies
        const token = localStorage.getItem('token') || getCookie('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle 401 responses
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear token from storage
            localStorage.removeItem('token');
            removeCookie('token');
            
            // Redirect to login page
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Helper function to get cookie value
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

// Helper function to remove cookie
function removeCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

const apiConnector = async(method, url, body=null, headers={}, param={}) => {
    return axiosInstance({
        method: method,
        url: url,
        data: body,
        headers: headers, 
        params: param,
        withCredentials: true
    });
}

export default apiConnector;
