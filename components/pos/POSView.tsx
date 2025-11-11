
import React, { useState, useMemo, useCallback } from 'react';
import { TFunction, Language, Product, View } from '../../types';
import { mockProducts } from '../../data/mockData';
import { XIcon } from '../icons/Icon';

interface CartItem extends Product {
  quantity: number;
}

const paymentMethods = ['cash', 'mada', 'visa', 'apple_pay'];

const ProductCard: React.FC<{ product: Product; onAdd: (product: Product) => void; t: TFunction; language: Language }> = ({ product, onAdd, t, language }) => (
    <div 
        onClick={() => onAdd(product)}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 flex flex-col justify-between cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
    >
        <div>
            <h3 className="font-bold text-gray-800 dark:text-white text-sm">{language === 'ar' ? product.nameAr : product.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t(product.department.toLowerCase() as keyof Parameters<TFunction>[0])}</p>
        </div>
        <p className="text-blue-500 font-semibold mt-2 text-sm">{product.price.toFixed(2)} {t('sar')}</p>
    </div>
);


const SaleCompletionModal: React.FC<{ t: TFunction; onNewSale: () => void }> = ({ t, onNewSale }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl text-center">
            <svg className="mx-auto mb-4 w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('sale_completed_successfully')}</h2>
            <button
                onClick={onNewSale}
                className="mt-6 px-6 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
                {t('new_sale')}
            </button>
        </div>
    </div>
);


export const POSView: React.FC<{ t: TFunction, language: Language, setView?: (view: View) => void }> = ({ t, language, setView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [paymentMethod, setPaymentMethod] = useState<string>('cash');
    const [showSaleComplete, setShowSaleComplete] = useState(false);

    const filteredProducts = useMemo(() => {
        if (!searchTerm) return mockProducts.slice(0, 20); // Show some products by default
        return mockProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            p.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) || 
            p.barcode.includes(searchTerm)
        );
    }, [searchTerm]);

    const addToCart = useCallback((product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    }, []);
    
    const updateQuantity = (productId: string, newQuantity: number) => {
        setCart(cart.map(item => item.id === productId ? {...item, quantity: newQuantity} : item).filter(item => item.quantity > 0));
    };

    const clearCart = () => setCart([]);
    
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.15;
    const grandTotal = subtotal + tax;
    
    const completeSale = () => {
        // Here you would normally save the sale to a database
        console.log({
            cart,
            subtotal,
            tax,
            grandTotal,
            paymentMethod
        });
        setShowSaleComplete(true);
    };

    const startNewSale = () => {
        setShowSaleComplete(false);
        clearCart();
    };

    return (
        <div className="flex flex-col md:flex-row h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            {showSaleComplete && <SaleCompletionModal t={t} onNewSale={startNewSale} />}
            {/* Products Section */}
            <div className="flex-1 p-4 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">{t('product')}</h2>
                    {setView && (
                        <button onClick={() => setView('dashboard')} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700">
                            <XIcon className="w-5 h-5"/> {t('exit_pos')}
                        </button>
                    )}
                </div>
                <input
                    type="text"
                    placeholder={t('search_products')}
                    className="w-full p-3 mb-4 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={e => setSearchTerm(e.target.value)}
                />
                <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                    {filteredProducts.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} t={t} language={language}/>)}
                </div>
            </div>

            {/* Cart Section */}
            <div className="w-full md:w-96 bg-white dark:bg-gray-800 p-4 flex flex-col shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">{t('cart')} ({cart.length} {t('items')})</h2>
                    <button onClick={clearCart} className="text-sm text-red-500 hover:underline">{t('clear_cart')}</button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {cart.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-center mt-10">{t('add_to_cart')}</p>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex items-center justify-between py-2 border-b dark:border-gray-700">
                                <div className="flex-1">
                                    <p className="font-semibold text-sm">{language === 'ar' ? item.nameAr : item.name}</p>
                                    <p className="text-xs text-gray-500">{item.price.toFixed(2)} {t('sar')}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input type="number" value={item.quantity} min="1" onChange={e => updateQuantity(item.id, parseInt(e.target.value, 10))} className="w-16 p-1 text-center border rounded-md dark:bg-gray-700 dark:border-gray-600" />
                                </div>
                                <p className="w-20 text-right font-semibold">{(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))
                    )}
                </div>
                <div className="border-t dark:border-gray-700 pt-4 mt-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">{t('subtotal')}</span><span>{subtotal.toFixed(2)} {t('sar')}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">{t('tax')}</span><span>{tax.toFixed(2)} {t('sar')}</span></div>
                    <div className="flex justify-between font-bold text-lg"><span >{t('grand_total')}</span><span>{grandTotal.toFixed(2)} {t('sar')}</span></div>
                </div>
                <div className="mt-4">
                    <p className="font-semibold mb-2">{t('select_payment')}</p>
                    <div className="grid grid-cols-2 gap-2">
                        {paymentMethods.map(method => (
                            <button 
                                key={method}
                                onClick={() => setPaymentMethod(method)}
                                className={`p-3 rounded-md text-sm font-medium transition-colors ${paymentMethod === method ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                            >
                                {t(method as keyof Parameters<TFunction>[0])}
                            </button>
                        ))}
                    </div>
                </div>
                <button
                    onClick={completeSale}
                    disabled={cart.length === 0}
                    className="w-full mt-6 py-4 text-white font-bold bg-green-500 rounded-md hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-lg"
                >
                    {t('complete_sale')}
                </button>
            </div>
        </div>
    );
};
