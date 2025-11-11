
import React from 'react';
import { TFunction } from '../../types';
import { mockEmployees } from '../../data/mockData';

export const HRView: React.FC<{ t: TFunction }> = ({ t }) => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('employee_management')}</h1>
      
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">{t('name')}</th>
                <th scope="col" className="px-6 py-3">{t('role')}</th>
                <th scope="col" className="px-6 py-3">{t('department')}</th>
                <th scope="col" className="px-6 py-3">{t('shift')}</th>
              </tr>
            </thead>
            <tbody>
              {mockEmployees.map(employee => (
                <tr key={employee.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {employee.name}
                  </th>
                  <td className="px-6 py-4">{employee.role}</td>
                  <td className="px-6 py-4">{employee.department}</td>
                  <td className="px-6 py-4">{employee.shift}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
