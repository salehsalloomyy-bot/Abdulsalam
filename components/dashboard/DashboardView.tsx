
import React from 'react';
import { TFunction } from '../../types';
import { mockSales, mockProducts } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
// FIX: Import missing icons used in StatCard components.
import { SARIcon, POSIcon, AnalyticsIcon, InventoryIcon } from '../icons/Icon';

interface StatCardProps {
    title: string;
    value: string;
    change?: string;
    icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
            {change && <p className={`text-sm ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{change}</p>}
        </div>
        <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
            {icon}
        </div>
    </div>
);


export const DashboardView: React.FC<{ t: TFunction }> = ({ t }) => {
    const totalRevenue = mockSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalInvoices = mockSales.length;
    const avgInvoiceValue = totalRevenue / totalInvoices;
    const lowStockItems = mockProducts.filter(p => p.stock <= p.minStock).length;
    
    // Process data for charts
    const salesByDay = mockSales.reduce((acc, sale) => {
        const date = new Date(sale.date).toLocaleDateString();
        acc[date] = (acc[date] || 0) + sale.total;
        return acc;
    }, {} as Record<string, number>);

    const chartData = Object.keys(salesByDay).map(date => ({
        date,
        revenue: salesByDay[date],
    }));

    const salesByProduct = mockSales.flatMap(s => s.items).reduce((acc, item) => {
        acc[item.productId] = (acc[item.productId] || 0) + item.quantity;
        return acc;
    }, {} as Record<string, number>);

    const topProductsData = Object.entries(salesByProduct)
        .map(([productId, sales]) => ({
            name: mockProducts.find(p => p.id === productId)?.name || 'Unknown',
            sales,
        }))
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 5);


    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('dashboard')}</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title={t('total_revenue')} value={`${totalRevenue.toFixed(2)} ${t('sar')}`} change="+5.4% this month" icon={<SARIcon className="w-6 h-6 text-blue-500"/>} />
                <StatCard title={t('total_invoices')} value={totalInvoices.toString()} change="+12 invoices today" icon={<POSIcon className="w-6 h-6 text-blue-500"/>} />
                <StatCard title={t('avg_invoice_value')} value={`${avgInvoiceValue.toFixed(2)} ${t('sar')}`} change="-1.2% today" icon={<AnalyticsIcon className="w-6 h-6 text-blue-500"/>} />
                <StatCard title={t('low_stock_items')} value={lowStockItems.toString()} icon={<InventoryIcon className="w-6 h-6 text-blue-500"/>} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t('revenue_overview')}</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                     <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t('top_selling_products')}</h2>
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={topProductsData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" width={80} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="sales" fill="#3b82f6" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
