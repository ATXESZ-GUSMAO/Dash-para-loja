export const MOCK_PRODUCTS = [
    {
        _id: 'p1',
        name: 'Air Jordan 1 Retro High OG',
        price: 1299.90,
        imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800',
        status: 'disponível',
        category: 'Calçados',
        stock: 12
    },
    {
        _id: 'p2',
        name: 'iPhone 15 Pro Max 256GB',
        price: 8499.00,
        imageUrl: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800',
        status: 'disponível',
        category: 'Eletrônicos',
        stock: 5
    },
    {
        _id: 'p3',
        name: 'Fone Sony WH-1000XM5',
        price: 2100.00,
        imageUrl: 'https://images.unsplash.com/photo-1675241940381-81781299fe4b?w=800',
        status: 'esgotado',
        category: 'Áudio',
        stock: 0
    },
    {
        _id: 'p4',
        name: 'Camiseta Minimalist Cotton',
        price: 89.90,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
        status: 'disponível',
        category: 'Vestuário',
        stock: 45
    }
];

export const MOCK_ORDERS = [
    {
        _id: 'o1',
        customerName: 'Ricardo Almeida',
        product: MOCK_PRODUCTS[0],
        status: 'concluído',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        total: 1299.90
    },
    {
        _id: 'o2',
        customerName: 'Beatriz Santos',
        product: MOCK_PRODUCTS[1],
        status: 'em andamento',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        total: 8499.00
    },
    {
        _id: 'o3',
        customerName: 'Felipe Mourão',
        product: MOCK_PRODUCTS[3],
        status: 'pendente',
        createdAt: new Date().toISOString(),
        total: 89.90
    },
    {
        _id: 'o4',
        customerName: 'Juliana Paes',
        product: MOCK_PRODUCTS[0],
        status: 'concluído',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        total: 1299.90
    }
];

export const MOCK_METRICS = {
    revenue: 15420.00,
    orders: 42,
    customers: 1240,
    inventory: 85,
    vendasSemana: [650, 980, 1200, 800, 1500, 2100, 1389]
};
