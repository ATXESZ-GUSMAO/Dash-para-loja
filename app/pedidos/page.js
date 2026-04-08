'use client';

import { useEffect, useState } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../lib/api';
import EmptyState from '../../components/EmptyState';
import { ShoppingCart, CheckCircle2, Clock, PlayCircle, Trash2, Filter, Inbox, User, Calendar, ExternalLink, Search } from 'lucide-react';
import { Card, Button, Badge } from '../../components/ui/index';

export default function PedidosPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            await api.put(`/orders/${id}`, { status: newStatus });
            setOrders(orders.map(o => o._id === id ? { ...o, status: newStatus } : o));
        } catch (err) {
            alert('Erro ao atualizar status');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Descartar este pedido permanentemente?')) return;
        try {
            await api.delete(`/orders/${id}`);
            setOrders(orders.filter(o => o._id !== id));
        } catch (err) {
            alert('Erro ao excluir');
        }
    };

    const statusConfig = {
        'pendente': { variant: 'warning', icon: Clock },
        'em andamento': { variant: 'info', icon: PlayCircle },
        'concluído': { variant: 'success', icon: CheckCircle2 },
    };

    const filteredOrders = orders.filter(o =>
        o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.product?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AppLayout title="Vendas & Leads">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div className="max-w-md w-full">
                    <div className="relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar por cliente ou produto..."
                            className="w-full bg-white dark:bg-surface-900 border-none rounded-2xl py-4 pl-14 pr-6 shadow-sm focus:ring-2 focus:ring-brand-500/20 transition-all font-medium text-slate-800 dark:text-white"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="px-6 py-3 bg-white dark:bg-surface-900 rounded-2xl shadow-sm flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Total hoje</p>
                            <p className="text-xl font-black text-brand-600 dark:text-brand-400">R$ 2.450,00</p>
                        </div>
                        <div className="w-1 h-8 bg-slate-100 dark:bg-surface-800 rounded-full" />
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                            <ExternalLink size={18} />
                        </div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col gap-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-24 animate-pulse bg-white dark:bg-surface-900 rounded-3xl" />
                    ))}
                </div>
            ) : filteredOrders.length === 0 ? (
                <Card className="p-20 border-dashed bg-transparent shadow-none">
                    <EmptyState
                        icon={Inbox}
                        title={searchTerm ? 'Não encontramos nada' : 'Sua lista de vendas está vazia'}
                        description={searchTerm ? `Nenhum pedido atende aos critérios de busca.` : 'Os pedidos gerados pelo catálogo aparecerão aqui transformados em leads prontos.'}
                    />
                </Card>
            ) : (
                <div className="space-y-4 animate-fade-in">
                    {filteredOrders.map((order) => {
                        const config = statusConfig[order.status];
                        return (
                            <Card key={order._id} className="p-8 hover:border-brand-500/40 relative overflow-hidden h-full">
                                <div className="flex flex-col xl:flex-row items-center gap-8">
                                    {/* Info Cliente */}
                                    <div className="flex-1 flex items-center gap-5 w-full">
                                        <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-surface-800 flex items-center justify-center text-slate-400 group-hover:scale-110 transition-transform">
                                            <User size={32} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-0.5 tracking-tight">{order.customerName}</h4>
                                            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                <Calendar size={12} /> {new Date(order.createdAt).toLocaleDateString('pt-BR')} às {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Produto Comprado */}
                                    <div className="flex-1 flex items-center gap-4 bg-slate-50 dark:bg-surface-800/40 p-4 rounded-2xl w-full">
                                        <div className="w-12 h-12 rounded-xl bg-white dark:bg-surface-900 flex items-center justify-center border border-slate-100 dark:border-surface-800 overflow-hidden">
                                            <img src={order.product?.imageUrl} className="w-full h-full object-cover" alt="" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Desejo de compra</p>
                                            <h5 className="font-bold text-slate-900 dark:text-white line-clamp-1">{order.product?.name}</h5>
                                        </div>
                                        <div className="font-black text-brand-600 dark:text-brand-400">
                                            R$ {order.total?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </div>
                                    </div>

                                    {/* Status & Ações */}
                                    <div className="flex items-center gap-6 w-full xl:w-auto xl:justify-end">
                                        <div className="flex flex-col gap-1.5 min-w-[140px]">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Pipeline</p>
                                            <select
                                                className="bg-transparent border-none text-xs font-black uppercase tracking-widest focus:ring-0 cursor-pointer p-1"
                                                value={order.status}
                                                onChange={(e) => updateStatus(order._id, e.target.value)}
                                            >
                                                <option value="pendente">🔴 Pendente</option>
                                                <option value="em andamento">🟡 Processando</option>
                                                <option value="concluído">🟢 Finalizado</option>
                                            </select>
                                        </div>

                                        <div className="w-px h-10 bg-slate-200 dark:bg-surface-800 hidden xl:block" />

                                        <div className="flex items-center gap-2">
                                            <Button variant="ghost" className="p-3 text-slate-400 hover:text-brand-600"><ExternalLink size={20} /></Button>
                                            <button
                                                onClick={() => handleDelete(order._id)}
                                                className="p-3 text-slate-400 hover:text-rose-500 rounded-xl transition-colors"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            )}
        </AppLayout>
    );
}
