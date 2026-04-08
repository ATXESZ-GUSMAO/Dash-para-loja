'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Mock de verificação de token
            setUser({ id: '1', name: 'Admin Atxes', email: 'admin@loja.com' });
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Simulação de delay de rede
        await new Promise(resolve => setTimeout(resolve, 800));

        if (email === 'admin@loja.com' && password === '123456') {
            const mockUser = { id: '1', name: 'Admin Atxes', email: 'admin@loja.com' };
            localStorage.setItem('token', 'mock-jwt-token');
            setUser(mockUser);
            router.push('/dashboard');
            return { success: true };
        } else {
            throw { response: { data: { message: 'Credenciais inválidas (admin@loja.com / 123456)' } } };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        router.push('/');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, authenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
