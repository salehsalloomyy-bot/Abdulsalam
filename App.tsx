
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardView } from './components/dashboard/DashboardView';
import { POSView } from './components/pos/POSView';
import { InventoryView } from './components/inventory/InventoryView';
import { HRView } from './components/hr/HRView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { View, Language } from './types';
import { translations } from './i18n/locales';

const App: React.FC = () => {
  const [view, setView] = useState<View>('dashboard');
  const [language, setLanguage] = useState<Language>('en');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = useCallback((key: keyof typeof translations.en) => {
    return translations[language][key] || key;
  }, [language]);

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <DashboardView t={t} />;
      case 'pos':
        return <POSView t={t} language={language} />;
      case 'inventory':
        return <InventoryView t={t} />;
      case 'hr':
        return <HRView t={t} />;
      case 'analytics':
        return <AnalyticsView t={t} />;
      default:
        return <DashboardView t={t} />;
    }
  };

  if (view === 'pos') {
    return <POSView t={t} language={language} setView={setView} />;
  }

  return (
    <div className={`flex h-screen bg-gray-100 dark:bg-gray-900 font-sans ${language === 'ar' ? 'font-serif' : ''}`}>
      <Sidebar view={view} setView={setView} t={t} language={language} isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          view={view}
          t={t} 
          language={language} 
          setLanguage={setLanguage} 
          setView={setView} 
          toggleSidebar={() => setSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 sm:p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
