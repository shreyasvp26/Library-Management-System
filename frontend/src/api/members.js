import client from './client';

export const getMembers = async (params) => {
    const response = await client.get('/api/members', { params });
    return response.data;
};

export const getMember = async (id) => {
    const response = await client.get(`/api/members/${id}`);
    return response.data;
};

export const createMember = async (data) => {
    const response = await client.post('/api/members', data);
    return response.data;
};

export const updateMember = async (id, data) => {
    const response = await client.put(`/api/members/${id}`, data);
    return response.data;
};

export const deleteMember = async (id) => {
    const response = await client.delete(`/api/members/${id}`);
    return response.data;
};
