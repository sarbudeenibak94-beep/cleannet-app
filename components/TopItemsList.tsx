// src/components/TopItemsList.tsx
import React from 'react';

interface Item {
  name: string;
  count: number;
}

interface TopItemsListProps {
  title: string;
  items: Item[];
  icon: React.ReactNode;
}

const TopItemsList: React.FC<TopItemsListProps> = ({ title, items, icon }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
    <h3 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-3">
      {icon}
      {title}
    </h3>
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-center text-sm">
          <span className="text-gray-600 dark:text-gray-300 truncate pr-4">{item.name}</span>
          <span className="font-medium text-slate-700 dark:text-slate-200">{item.count.toLocaleString()}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default TopItemsList;