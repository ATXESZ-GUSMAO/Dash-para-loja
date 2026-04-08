'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({ dark: true, toggle: () => { } });

export function ThemeProvider({ children }) {
    const [dark, setDark] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('theme');
        if (saved) {
            setDark(saved === 'dark');
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setDark(prefersDark);
        }
        setMounted(true);
        console.log('🌓 ThemeProvider: Mounted with dark =', saved === 'dark');
    }, []);

    useEffect(() => {
        if (!mounted) return;

        console.log('🌓 ThemeProvider: Toggling dark =', dark);

        if (dark) {
            document.documentElement.classList.add('dark');
            document.documentElement.style.colorScheme = 'dark';
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.style.colorScheme = 'light';
            localStorage.setItem('theme', 'light');
        }
    }, [dark, mounted]);

    const toggle = () => {
        console.log('🌓 ThemeProvider: Toggle clicked');
        setDark(prev => !prev);
    };

    return (
        <ThemeContext.Provider value={{ dark, toggle }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
