import axios from 'axios';

let accessToken = null;

export const setAccessToken = (token) => {
    accessToken = token;
};

export const getAccessToken = () => accessToken;

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true // Important for httpOnly cookies
});

// Request interceptor to add token
client.interceptors.request.use(
    (config) => {
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling and token refresh
client.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If 401 and not already retrying
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Attempt to refresh token
                // We assume the refresh token is in an httpOnly cookie, so we just call the endpoint.
                // If the backend expects a refresh token in the body (fallback), we try to get it from localStorage.
                const refreshToken = localStorage.getItem('refreshToken');

                const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/refresh`, {
                    refreshToken: refreshToken || undefined
                }, {
                    withCredentials: true
                });

                const { access } = response.data;
                const newAccessToken = access.token;

                setAccessToken(newAccessToken);

                // Update header and retry original request
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return client(originalRequest);
            } catch (refreshError) {
                // Refresh failed - logout
                setAccessToken(null);
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('user');
                // Only redirect if not already on login page to avoid loops
                if (!window.location.pathname.includes('/login')) {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default client;
