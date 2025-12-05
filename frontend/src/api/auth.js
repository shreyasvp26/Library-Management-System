import client from './client';

export const login = async (credentials) => {
    const response = await client.post('/api/auth/login', credentials);
    return response.data;
};

export const logout = async () => {
    // Optional: Call backend to invalidate token if needed
    // await client.post('/api/auth/logout');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
};

export const getCurrentUser = async () => {
    const response = await client.get('/api/auth/me');
    return response.data;
};
