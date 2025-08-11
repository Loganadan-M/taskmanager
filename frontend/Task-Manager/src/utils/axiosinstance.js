import axios from 'axios';
import { BASE_URL } from './apipaths';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('token');
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response) {
            const status = error.response.status;

            if (status === 401) {
                window.location.href = '/login'; // Redirect to login if unauthorized
            } else if (status === 500) {
                console.error('Server error:', error.response.data);
            }
        } else if (error.code === 'ECONNABORTED') {
            console.error('Request timeout. Try again later.');
        } else {
            console.error('Unexpected error:', error);
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
