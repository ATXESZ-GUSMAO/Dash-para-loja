import axios from 'axios';
import { MOCK_PRODUCTS, MOCK_ORDERS } from './mock/data';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para MOCK (Simulando Backend Offline com dados realistas)
api.interceptors.request.use(async (config) => {
    const { url, method } = config;

    // Simulação de delay real de rede
    await new Promise(resolve => setTimeout(resolve, 600));

    // GET Products
    if (url === '/products' && method === 'get') {
        config.adapter = () => Promise.resolve({
            data: { data: MOCK_PRODUCTS, total: MOCK_PRODUCTS.length },
            status: 200, statusText: 'OK', headers: {}, config
        });
    }

    // GET Orders
    if (url === '/orders' && method === 'get') {
        config.adapter = () => Promise.resolve({
            data: { data: MOCK_ORDERS, total: MOCK_ORDERS.length },
            status: 200, statusText: 'OK', headers: {}, config
        });
    }

    // Mock Auth
    if (url === '/auth/me' && method === 'get') {
        config.adapter = () => Promise.resolve({
            data: { user: { name: 'Admin Atxes', email: 'admin@loja.com' } },
            status: 200, statusText: 'OK', headers: {}, config
        });
    }

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
