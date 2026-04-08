'use client';

import { useEffect, useState } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../lib/api';
import { CardSkeleton } from '../../components/Skeleton';
import { MetricCard, SalesChart } from '../../components/dashboard/index';
import { ShoppingBag, Package, Users, DollarSign, ArrowUpRight, ArrowDownRight, LayoutDashboard, Zap } from 'lucide-react';
import { MOCK_METRICS } from '../../lib/mock/data';
import { Card, Button } from '../../components/ui/index';

export default function DashboardPage() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulação de carregamento de métricas
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const stats = [
        { title: 'Receita Total', value: `R$ ${MOCK_METRICS.revenue.toLocaleString()}`, icon: DollarSign, trend: 'up', trendValue: '+12.5%', color: 'bg-brand-600', chart: [1200, 1500, 1300, 1800, 2200, 2000, 2500] },
        { title: 'Novos Pedidos', value: MOCK_METRICS.orders, icon: ShoppingBag, trend: 'up', trendValue: '+18.2%', color: 'bg-indigo-600', chart: [10, 15, 12, 25, 30, 28, 42] },
        { title: 'Clientes Ativos', value: MOCK_METRICS.customers, icon: Users, trend: 'down', trendValue: '-3.1%', color: 'bg-blue-600', chart: [1300, 1280, 1290, 1260, 1240, 1250, 1240] },
        { title: 'Itens em Estoque', value: MOCK_METRICS.inventory, icon: Package, trend: 'up', trendValue: '+2', color: 'bg-emerald-600', chart: [80, 82, 85, 83, 84, 86, 85] },
    ];

    if (loading) {
        return (
            <AppLayout title="Visão Geral">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    <CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton />
                </div>
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 h-96 animate-pulse bg-white dark:bg-surface-900 rounded-[2rem]" />
                    <div className="h-96 animate-pulse bg-white dark:bg-surface-900 rounded-[2rem]" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout title="Página Inicial">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-fade-in">
                {stats.map((stat, i) => (
                    <MetricCard
                        key={i}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                        trendValue={stat.trendValue}
                        chartData={stat.chart}
                    />
                ))}
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
                {/* Gráfico de Vendas */}
                <Card className="lg:col-span-2 p-10">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Performance Semanal</h4>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Volume de Vendas</p>
                        </div>
                        <select className="bg-slate-50 dark:bg-surface-800 border-none rounded-xl text-xs font-black uppercase tracking-widest px-4 py-2 outline-none cursor-pointer">
                            <option>Últimos 7 dias</option>
                            <option>Últimos 30 dias</option>
                        </select>
                    </div>
                    <SalesChart data={MOCK_METRICS.vendasSemana} />
                </Card>

                {/* Card de Atalho / Info */}
                <div className="flex flex-col gap-6">
                    <Card className="p-10 bg-brand-600 text-white border-none relative overflow-hidden group">
                        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                        <Zap className="text-brand-300 mb-6" size={32} fill="currentColor" />
                        <h4 className="text-2xl font-black leading-tight mb-4 tracking-tight">Escale suas vendas com o Plano Pro</h4>
                        <p className="text-brand-100 font-medium text-sm leading-relaxed mb-8 opacity-80">Desbloqueie relatórios avançados e integração ilimitada com checkout Pix.</p>
                        <Button variant="secondary" className="w-full bg-white text-brand-600 hover:bg-brand-50 border-none py-3 h-14">Upgrade Agora</Button>
                    </Card>

                    <Card className="p-10">
                        <h4 className="text-lg font-black mb-6 flex items-center gap-2">
                            <ArrowUpRight className="text-emerald-500" /> Atividade Recente
                        </h4>
                        <div className="space-y-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-surface-800 flex items-center justify-center text-xs font-black">
                                        {i}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Novo pedido recebido</p>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Há {i * 10} minutos</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
