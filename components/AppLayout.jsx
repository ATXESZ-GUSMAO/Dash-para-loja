'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthContext';
import Sidebar from './Sidebar';
import { Loader2 } from 'lucide-react';

export default function AppLayout({ children, title }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { authenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !authenticated) {
            router.push('/');
        }
    }, [authenticated, loading, router]);

    if (loading || !authenticated) {
        return (
            <div className="flex h-screen items-center justify-center bg-white dark:bg-surface-900">
                <Loader2 className="animate-spin text-brand-500" size={40} />
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar Desktop */}
            <div className="hidden lg:flex shrink-0">
                <Sidebar />
            </div>

            {/* Sidebar Mobile overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
                    <div className="relative z-10">
                        <Sidebar onClose={() => setSidebarOpen(false)} />
                    </div>
                </div>
            )}

            {/* Conteúdo Principal */}
            <div className="flex-1 flex flex-col overflow-hidden bg-slate-50 dark:bg-surface-950">
                {/* Topbar */}
                <header className="h-20 shrink-0 flex items-center justify-between px-10 border-b border-slate-200/60 dark:border-surface-800 z-10" style={{ backgroundColor: 'var(--bg-card)', backdropFilter: 'blur(20px)' }}>
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-3 rounded-2xl bg-slate-100 dark:bg-surface-800 hover:bg-slate-200 dark:hover:bg-surface-700 text-slate-600 dark:text-slate-300 transition-colors"
                        >
                            ☰
                        </button>
                        <div className="space-y-0.5">
                            <h1 className="font-black text-xl text-slate-900 dark:text-white tracking-tight">{title}</h1>
                            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Sistema Online
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-black text-slate-900 dark:text-white">Admin Atxes</p>
                            <p className="text-[10px] font-bold text-slate-400">Plano Pro Elite</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center text-white text-lg font-black shadow-lg shadow-brand-500/20">
                            A
                        </div>
                    </div>
                </header>

                {/* Scroll Area */}
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
