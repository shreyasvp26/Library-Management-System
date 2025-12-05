import client from './client';

export const getBooks = async (params) => {
    const response = await client.get('/api/books', { params });
    return response.data;
};

export const getBook = async (id) => {
    const response = await client.get(`/api/books/${id}`);
    return response.data;
};

export const createBook = async (data) => {
    const response = await client.post('/api/books', data);
    return response.data;
};

export const updateBook = async (id, data) => {
    const response = await client.put(`/api/books/${id}`, data);
    return response.data;
};

export const deleteBook = async (id) => {
    const response = await client.delete(`/api/books/${id}`);
    return response.data;
};

export const updateStock = async (id, type, quantity) => {
    // type: 'increment' or 'decrement'
    // Backend expects: { operation: 'increment' | 'decrement', quantity: number }
    const response = await client.post(`/api/books/${id}/stock`, { operation: type, quantity });
    return response.data;
};

export const importBooks = async (formData) => {
    const response = await client.post('/api/books/import', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};
