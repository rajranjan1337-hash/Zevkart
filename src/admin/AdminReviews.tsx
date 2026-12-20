import React from 'react';
import { useStore } from '../context/StoreContext';
import { Star, Trash2 } from 'lucide-react';

export const AdminReviews: React.FC = () => {
  const { reviews } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Customer Reviews Moderation</h1>
        <p className="text-xs text-slate-500">Moderate and manage product reviews and ratings.</p>
      </div>

      <div className="space-y-4">
        {reviews.map(rev => (
          <div key={rev.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">{rev.userName}</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Verified</span>
              </div>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-500' : ''}`} />
                ))}
              </div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">{rev.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">{rev.comment}</p>
            </div>
            <span className="text-xs text-slate-400">{rev.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
