
import React, { useState } from 'react';
import { TFunction } from '../../types';
import { generateAnalysis } from '../../services/geminiService';
import { mockSales, mockProducts } from '../../data/mockData';
import { AnalyticsIcon } from '../icons/Icon';

export const AnalyticsView: React.FC<{ t: TFunction }> = ({ t }) => {
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setError('');
    setAnalysis('');
    try {
      const result = await generateAnalysis(query, mockSales, mockProducts);
      setAnalysis(result);
    } catch (err) {
      setError(t('error_generating_analysis'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('ai_powered_analytics')}</h1>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <div className="flex flex-col gap-4">
          <label htmlFor="ai-query" className="font-semibold text-gray-700 dark:text-gray-200">{t('ask_anything_about_sales')}</label>
          <textarea
            id="ai-query"
            rows={4}
            className="w-full p-3 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={t('sales_analysis_prompt')}
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="self-start px-6 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <AnalyticsIcon className="w-5 h-5"/>
            {isLoading ? t('generating') : t('generate_analysis')}
          </button>
        </div>
      </div>

      {(isLoading || error || analysis) && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t('analysis_result')}</h2>
          {isLoading && <div className="text-center p-4 text-gray-500 dark:text-gray-400">{t('generating')}</div>}
          {error && <div className="text-center p-4 text-red-500">{error}</div>}
          {analysis && <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap font-sans">{analysis}</div>}
        </div>
      )}
    </div>
  );
};
