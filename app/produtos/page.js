'use client';

import { useEffect, useState } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../lib/api';
import { ProductSkeleton } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import { generateWhatsAppLink } from '../../lib/utils';
import { Plus, ExternalLink, Trash2, Image as ImageIcon, Search, Filter, MoreVertical, ShoppingBag } from 'lucide-react';
import { Button, Card, Badge, Input } from '../../components/ui/index';

const WA_NUMBER = '5511999999999';

export default function ProdutosPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({ name: '', price: '', imageUrl: '', status: 'disponível', category: 'Geral' });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleWhatsAppClick = (productName) => {
        const link = generateWhatsAppLink(WA_NUMBER, productName);
        window.open(link, '_blank');
    };

    const handleDelete = async (id) => {
        if (!confirm('Excluir este produto permanentemente?')) return;
        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter(p => p._id !== id));
        } catch (err) {
            alert('Erro ao excluir');
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AppLayout title="Inventário Pro">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div className="max-w-md w-full">
                    <div className="relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar por nome ou categoria..."
                            className="w-full bg-white dark:bg-surface-900 border-none rounded-2xl py-4 pl-14 pr-6 shadow-sm focus:ring-2 focus:ring-brand-500/20 transition-all font-medium text-slate-800 dark:text-white"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <Button variant="secondary" className="flex-1 md:flex-none h-14 px-8">
                        <Filter size={18} /> Filtros
                    </Button>
                    <Button onClick={() => setShowModal(true)} className="flex-1 md:flex-none h-14 px-8 shadow-indigo-500/10">
                        <Plus size={20} /> Adicionar Produto
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    <ProductSkeleton /><ProductSkeleton /><ProductSkeleton />
                </div>
            ) : filteredProducts.length === 0 ? (
                <Card className="p-20 border-dashed bg-transparent shadow-none">
                    <EmptyState
                        icon={ShoppingBag}
                        title={searchTerm ? 'Nenhum resultado' : 'Seu catálogo está vazio'}
                        description={searchTerm ? `Não encontramos nada para "${searchTerm}". Tente outros termos.` : 'Comece adicionando seus produtos de maior sucesso para automatizar suas vendas via Instagram.'}
                        actionLabel={searchTerm ? 'Limpar Busca' : 'Cadastrar novo Produto'}
                        onAction={() => searchTerm ? setSearchTerm('') : setShowModal(true)}
                    />
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 animate-fade-in">
                    {filteredProducts.map((p) => (
                        <Card key={p._id} className="overflow-hidden flex flex-col group h-full">
                            <div className="h-64 relative bg-slate-100 dark:bg-surface-800 overflow-hidden">
                                {p.imageUrl ? (
                                    <img
                                        src={p.imageUrl}
                                        alt={p.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                                        <ImageIcon size={64} strokeWidth={1} />
                                    </div>
                                )}
                                <div className="absolute top-4 left-4 z-10">
                                    <Badge variant={p.status === 'disponível' ? 'success' : 'danger'}>
                                        {p.status}
                                    </Badge>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <p className="text-white text-xs font-black uppercase tracking-widest leading-none">Estoque: {p.stock || 0} unidades</p>
                                </div>
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex items-start justify-between mb-2">
                                    <p className="text-[10px] font-black text-brand-600 dark:text-brand-400 uppercase tracking-widest">{p.category || 'Geral'}</p>
                                    <button className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"><MoreVertical size={18} /></button>
                                </div>
                                <h3 className="font-black text-2xl text-slate-900 dark:text-white mb-2 tracking-tight line-clamp-1">{p.name}</h3>
                                <p className="text-slate-900 dark:text-white font-black text-3xl mb-8 tracking-tighter">
                                    R$ {p.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </p>

                                <div className="mt-auto flex gap-3 pt-6 border-t border-slate-100 dark:border-surface-800">
                                    <Button
                                        variant="secondary"
                                        onClick={() => handleWhatsAppClick(p.name)}
                                        className="flex-1 py-3 h-12 text-xs"
                                        icon={ExternalLink}
                                    >
                                        Gerar Link
                                    </Button>
                                    <button
                                        onClick={() => handleDelete(p._id)}
                                        className="w-12 h-12 flex items-center justify-center text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-2xl transition-all"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}
