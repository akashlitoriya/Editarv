import axios from 'axios';

const axiosInstance = axios.create();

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
