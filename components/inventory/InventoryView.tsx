
import React, { useState, useMemo } from 'react';
import { TFunction, Product, Department } from '../../types';
import { mockProducts } from '../../data/mockData';

const getStatus = (product: Product) => {
  if (new Date(product.expiryDate) < new Date()) {
    return 'expired';
  }
  if (product.stock <= product.minStock) {
    return 'low_stock';
  }
  return 'in_stock';
};

const statusClasses = {
  in_stock: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  low_stock: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  expired: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const departments: Department[] = ['Fruits', 'Vegetables', 'Refrigerated', 'Meats', 'Bakery'];

export const InventoryView: React.FC<{ t: TFunction }> = ({ t }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | 'all'>('all');

  const filteredProducts = useMemo(() => {
    return mockProducts
      .filter(p => {
        const term = searchTerm.toLowerCase();
        return p.name.toLowerCase().includes(term) || p.nameAr.toLowerCase().includes(term) || p.barcode.includes(term);
      })
      .filter(p => selectedDept === 'all' || p.department === selectedDept);
  }, [searchTerm, selectedDept]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('inventory_management')}</h1>
      
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder={t('search_products')}
            className="flex-grow p-2 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select 
            className="p-2 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedDept}
            onChange={e => setSelectedDept(e.target.value as Department | 'all')}
          >
            <option value="all">{t('all_products')}</option>
            {departments.map(dept => <option key={dept} value={dept}>{t(dept.toLowerCase() as keyof Parameters<TFunction>[0])}</option>)}
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">{t('product')}</th>
                <th scope="col" className="px-6 py-3">{t('department')}</th>
                <th scope="col" className="px-6 py-3 text-center">{t('stock_level')}</th>
                <th scope="col" className="px-6 py-3 text-center">{t('status')}</th>
                <th scope="col" className="px-6 py-3">{t('expiry_date')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => {
                const status = getStatus(product);
                return (
                  <tr key={product.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      {product.name} / {product.nameAr}
                    </th>
                    <td className="px-6 py-4">{t(product.department.toLowerCase() as keyof Parameters<TFunction>[0])}</td>
                    <td className="px-6 py-4 text-center">{product.stock}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status]}`}>
                        {t(status)}
                      </span>
                    </td>
                    <td className={`px-6 py-4 ${status === 'expired' ? 'text-red-500 font-bold' : ''}`}>
                      {new Date(product.expiryDate).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
