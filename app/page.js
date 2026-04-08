'use client';

import { useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { ShoppingBag, ArrowRight, Globe, Monitor } from 'lucide-react';
import { Button, Card, Input } from '../components/ui/index';

export default function LoginPage() {
    const [email, setEmail] = useState('admin@loja.com');
    const [password, setPassword] = useState('123456');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(email, password);
        } catch (err) {
            setError(err.response?.data?.message || 'Falha na autenticação. Verifique seus dados.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-surface-950 flex flex-col lg:flex-row overflow-hidden">
            {/* Esquerda: Branding & Visual */}
            <div className="hidden lg:flex lg:w-1/2 bg-brand-600 p-20 flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                        <ShoppingBag size={24} strokeWidth={2.5} />
                    </div>
                    <span className="text-xl font-black text-white tracking-tight">LINKER</span>
                </div>

                <div className="relative z-10 max-w-lg">
                    <h2 className="text-6xl font-black text-white leading-[1.1] mb-8">
                        Gerencie sua loja no Instagram como um <span className="text-brand-200 uppercase">Pro</span>.
                    </h2>
                    <p className="text-xl text-brand-100 font-medium leading-relaxed opacity-80">
                        A plataforma definitiva para automatizar seu catálogo, gerenciar pedidos e escalar suas vendas direto pelo WhatsApp.
                    </p>
                </div>

                <div className="relative z-10 flex items-center gap-8 text-brand-100 opacity-60 text-sm font-bold uppercase tracking-widest">
                    <span>Performance</span>
                    <span>•</span>
                    <span>Segurança</span>
                    <span>•</span>
                    <span>Escalabilidade</span>
                </div>
            </div>

            {/* Direita: Form Login */}
            <div className="flex-1 flex items-center justify-center p-8 sm:p-20 animate-fade-in">
                <div className="w-full max-w-md">
                    <div className="mb-12">
                        <div className="lg:hidden mb-10 flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-xl">
                                <ShoppingBag size={24} />
                            </div>
                            <span className="text-xl font-black text-slate-900 dark:text-white">LINKER</span>
                        </div>
                        <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">Bem-vindo de volta!</h3>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">Acesse sua conta para gerenciar seu negócio.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="E-mail Corporativo"
                            type="email"
                            required
                            placeholder="exemplo@loja.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                        <Input
                            label="Sua Senha"
                            type="password"
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            error={error}
                        />

                        <div className="flex items-center justify-between py-2">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer" />
                                <span className="text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">Lembrar de mim</span>
                            </label>
                            <button type="button" className="text-sm font-bold text-brand-600 hover:text-brand-700">Esqueci a senha</button>
                        </div>

                        <Button type="submit" loading={loading} className="w-full h-16 text-lg">
                            Acessar Painel <ArrowRight size={20} />
                        </Button>
                    </form>

                    <div className="mt-12">
                        <div className="relative mb-8">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-surface-800" /></div>
                            <div className="relative flex justify-center text-xs"><span className="px-4 bg-slate-50 dark:bg-surface-950 text-slate-400 font-bold uppercase tracking-widest">Ou continue com</span></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="btn-secondary py-3.5"><Globe size={20} /> GitHub</button>
                            <button className="btn-secondary py-3.5"><Monitor size={20} /> Google</button>
                        </div>
                    </div>

                    <p className="mt-12 text-center text-slate-400 text-sm font-bold">
                        Não tem uma conta? <button className="text-brand-600 hover:underline">Comece agora gratuitamente.</button>
                    </p>
                </div>
            </div>
        </div>
    );
}