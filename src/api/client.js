import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:4000/api'
});

export const getRealtimeReport = async (params) => {
    const response = await api.get('/reports/realtime', { params });
    return response.data;
};

export const getCourseDetail = async (courseId) => {
    const response = await api.get(`/reports/course/${courseId}`);
    return response.data;
};

export const initSnapshot = async () => {
    const response = await api.post('/snapshots/init');
    return response.data;
};

export const refreshSnapshot = async () => {
    const response = await api.post('/snapshots/refresh');
    return response.data;
};

export const getLatestSnapshot = async () => {
    const response = await api.get('/snapshots/latest');
    return response.data;
};