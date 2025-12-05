import client from './client';

export const createReservation = async (data) => {
    // data: { memberId, bookId }
    const response = await client.post('/api/reservations', data);
    return response.data;
};

export const getReservations = async (params) => {
    const response = await client.get('/api/reservations', { params });
    return response.data;
};

export const cancelReservation = async (id) => {
    const response = await client.delete(`/api/reservations/${id}`);
    return response.data;
};
