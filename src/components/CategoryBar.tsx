import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ChevronDown } from 'lucide-react';

export const CategoryBar: React.FC = () => {
  const { categories, setSelectedCategory } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = (catName: string, slug: string) => {
    setSelectedCategory(catName);
    navigate(`/category/${slug}`);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between overflow-x-auto py-3 gap-6 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.name, cat.slug)}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 whitespace-nowrap transition-colors group"
            >
              <span>{cat.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
