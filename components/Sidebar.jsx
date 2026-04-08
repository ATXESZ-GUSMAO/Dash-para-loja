'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import { LayoutDashboard, ShoppingBag, Package, LogOut, Sun, Moon, Zap, Users, ShoppingCart } from 'lucide-react';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/produtos', label: 'Produtos', icon: Package },
    { href: '/pedidos', label: 'Pedidos', icon: ShoppingCart },
];

export default function Sidebar({ onClose }) {
    const pathname = usePathname();
    const { dark, toggle } = useTheme();

    return (
        <aside className="flex flex-col h-full w-64 border-r border-slate-200 dark:border-white/5 p-4 gap-2 animate-slide-in" style={{ backgroundColor: 'var(--bg-card)' }}>
            {/* Logo */}
            <div className="flex items-center justify-between mb-6 px-1">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-emerald-600 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                        L
                    </div>
                    <div>
                        <p className="font-bold text-sm text-slate-900 dark:text-white leading-tight">Loja</p>
                        <p className="text-xs text-brand-500 font-medium">Instagram</p>
                    </div>
                </div>
                {onClose && (
                    <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 lg:hidden">
                        ✕
                    </button>
                )}
            </div>

            {/* Navegação */}
            <nav className="flex-1 flex flex-col gap-1">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-3 mb-1">Menu</p>
                {navItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className={`sidebar-link ${active ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
                        >
                            <item.icon size={20} strokeWidth={active ? 2.5 : 2} />
                            <span>{item.label}</span>
                            {active && (
                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Rodapé - Configurações & Logout */}
            <div className="border-t border-slate-100 dark:border-slate-800/50 pt-4 flex flex-col gap-3">
                {/* Theme Switcher Premium */}
                <div className="px-3 pb-2">
                    <button
                        onClick={toggle}
                        className="w-full flex items-center justify-between p-1.5 rounded-2xl bg-slate-100 dark:bg-surface-800 border border-slate-200 dark:border-surface-700/50 transition-all duration-300"
                    >
                        <div className={`p-2 rounded-xl transition-all duration-300 ${!dark ? 'bg-white shadow-sm text-amber-500' : 'text-slate-400'}`}>
                            <Sun size={18} />
                        </div>
                        <div className={`p-2 rounded-xl transition-all duration-300 ${dark ? 'bg-surface-700 shadow-sm text-indigo-400' : 'text-slate-400'}`}>
                            <Moon size={18} />
                        </div>
                    </button>
                </div>

                <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-400 font-bold transition-all duration-200">
                    <LogOut size={20} />
                    <span>Sair do Sistema</span>
                </Link>
            </div>
        </aside>
    );
}
