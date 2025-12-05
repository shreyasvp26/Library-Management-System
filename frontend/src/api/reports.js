import client from './client';

export const getCirculationStats = async () => {
    const response = await client.get('/api/reports/circulation');
    return response.data;
};

export const getOverdueReport = async () => {
    const response = await client.get('/api/reports/overdue');
    return response.data;
};

export const getMostBorrowed = async () => {
    const response = await client.get('/api/reports/most-borrowed');
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await client.get('/api/reports/dashboard-stats');
    return response.data;
};

export const getLogs = async () => {
    const response = await client.get('/api/reports/activity-logs');
    return response.data;
};
