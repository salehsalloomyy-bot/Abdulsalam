
import React from 'react';
import { View, Language, TFunction } from '../../types';
import { MenuIcon, POSIcon, SunIcon, MoonIcon, XIcon } from '../icons/Icon';

interface HeaderProps {
  t: TFunction;
  language: Language;
  setLanguage: (lang: Language) => void;
  setView: (view: View) => void;
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
  // FIX: Add `view` to HeaderProps to receive the current view from App.
  view: View;
}

export const Header: React.FC<HeaderProps> = ({ t, language, setLanguage, setView, toggleSidebar, isSidebarOpen, view }) => {
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };
  
  // A simple dark mode toggle for aesthetics.
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center">
        <button onClick={toggleSidebar} className="text-gray-500 dark:text-gray-400 focus:outline-none md:hidden">
          {isSidebarOpen 
            ? <XIcon className="w-6 h-6"/> 
            : <MenuIcon className="w-6 h-6" />}
        </button>
        {/* FIX: The `view` prop is now available to be used here. */}
        <h1 className="text-lg font-semibold text-gray-800 dark:text-white hidden md:block mx-4">{t(view as keyof Parameters<TFunction>[0] || 'dashboard')}</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button onClick={() => setView('pos')} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
          <POSIcon className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
          {t('pos')}
        </button>
        
        <div>
          <select
            value={language}
            onChange={handleLanguageChange}
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md px-3 py-2 focus:outline-none"
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </div>

        <button onClick={toggleDarkMode} className="text-gray-500 dark:text-gray-400 focus:outline-none">
            <SunIcon className="w-6 h-6 hidden dark:block" />
            <MoonIcon className="w-6 h-6 dark:hidden" />
        </button>
      </div>
    </header>
  );
};
