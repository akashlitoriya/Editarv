import axios from 'axios';

const axiosInstance = axios.create({});

const apiConnector = async (url, method='GET', data=null, headers={}, params={}) => {
    return axiosInstance({
        url,
        method,
        data,
        headers: {
            'Content-Type': 'application/json',
            ...headers
        },
        params: {
            ...params
        }
    });
}

export default apiConnector;