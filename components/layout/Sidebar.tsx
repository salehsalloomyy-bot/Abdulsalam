
import React from 'react';
import { View, TFunction, Language } from '../../types';
import { DashboardIcon, POSIcon, InventoryIcon, HRIcon, AnalyticsIcon, XIcon } from '../icons/Icon';

interface SidebarProps {
  view: View;
  setView: (view: View) => void;
  t: TFunction;
  language: Language;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const navItems = [
  { id: 'dashboard', icon: DashboardIcon },
  { id: 'inventory', icon: InventoryIcon },
  { id: 'hr', icon: HRIcon },
  { id: 'analytics', icon: AnalyticsIcon },
];

export const Sidebar: React.FC<SidebarProps> = ({ view, setView, t, language, isOpen, setOpen }) => {
  const baseItemClass = "flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200";
  const activeItemClass = "bg-blue-600 text-white";
  const inactiveItemClass = "text-gray-300 hover:bg-gray-700 hover:text-white";

  const sidebarClasses = `
    bg-gray-800 text-white flex flex-col transition-all duration-300 ease-in-out
    fixed md:relative md:translate-x-0 h-full z-30
    ${isOpen ? 'w-64' : 'w-0'}
    ${language === 'ar' ? (isOpen ? 'translate-x-0' : 'translate-x-full') : (isOpen ? 'translate-x-0' : '-translate-x-full')}
  `;

  return (
    <>
      <div className={sidebarClasses}>
        <div className={`flex items-center justify-between p-4 h-16 border-b border-gray-700 ${!isOpen && 'hidden'}`}>
          <h1 className="text-xl font-bold whitespace-nowrap">Supermarket AI</h1>
           <button onClick={() => setOpen(false)} className="md:hidden text-gray-400 hover:text-white">
              <XIcon className="w-6 h-6" />
          </button>
        </div>
        <nav className={`flex-1 p-2 ${!isOpen && 'hidden'}`}>
           <a
            onClick={() => setView('pos')}
            className={`${baseItemClass} bg-green-500 text-white hover:bg-green-600 mb-4`}
          >
            <POSIcon className={`w-6 h-6 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
            <span className="font-medium">{t('pos')}</span>
          </a>
          {navItems.map(item => (
            <a
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`${baseItemClass} ${view === item.id ? activeItemClass : inactiveItemClass}`}
            >
              <item.icon className={`w-6 h-6 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
              <span className="font-medium">{t(item.id as keyof typeof t.arguments)}</span>
            </a>
          ))}
        </nav>
      </div>
       {isOpen && <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"></div>}
    </>
  );
};
