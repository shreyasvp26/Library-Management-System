import client from './client';

export const checkoutBook = async (data) => {
    // data: { memberId, bookId, dueDate }
    const response = await client.post('/api/loans/checkout', data);
    return response.data;
};

export const returnBook = async (data) => {
    // data: { loanId }
    const response = await client.post('/api/loans/return', data);
    return response.data;
};

export const renewBook = async (data) => {
    // data: { loanId }
    const response = await client.post('/api/loans/renew', data);
    return response.data;
};

export const getLoans = async (params) => {
    const response = await client.get('/api/loans', { params });
    return response.data;
};
