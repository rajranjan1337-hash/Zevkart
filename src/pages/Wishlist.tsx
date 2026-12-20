import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const { wishlist, products } = useStore();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">My Wishlist ({wishlistedProducts.length})</h1>

      {wishlistedProducts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-16 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <Heart className="w-12 h-12 text-slate-300 mx-auto" />
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">Your wishlist is empty.</p>
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 text-white font-semibold text-xs rounded-2xl shadow-md">
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
