import axios from 'axios';

const api = axios.create({
    baseURL: 'https://mind-mate-api.runasp.net/api', // تأكد إن البورت صح حسب الـ backend
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor لإضافة التوكن لكل طلب (Request)
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

export const ApiService = {
// Auth endpoints
    login: (credentials) => api.post('/Auth/login', credentials),
    register: (userData) => api.post('/Auth/register', userData),

    // User endpoints
    getDepartments: () => api.get('/Department'),
    
    // Emotion Records
    addEmotion: (data) => api.post('/EmotionRecords', data),
    getUserEmotions: () => api.get('/EmotionRecords/my-emotions'),

    // Admin endpoints
    getAllUsers: (pageNumber = 1, pageSize = 10) => api.get(`/User?pageNumber=${pageNumber}&pageSize=${pageSize}`),
    deleteUser: (id) => api.delete(`/User/${id}`),
    
    getAllDepartments: (pageNumber = 1, pageSize = 10) => api.get(`/Department?pageNumber=${pageNumber}&pageSize=${pageSize}`),
    createDepartment: (data) => api.post('/Department', data),
    
    getAnalysisReport: (url, params) => api.get(url, { params }),

    getAllAnalysisReports: () => api.get('/AnalysisReport'),

    forgotPassword: (data) => api.post('/Auth/forgot-password', data),
    resetPassword: (data) => api.post('/Auth/reset-password', data),

};

export default ApiService;

