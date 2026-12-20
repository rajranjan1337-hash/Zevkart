import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Star, Heart, ShoppingCart, Share2 } from 'lucide-react';
import { ShareModal } from './ShareModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [shareOpen, setShareOpen] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <>
      <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
        
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-sky-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-md uppercase tracking-wider">
            Save {product.discount}%
          </div>
        )}

        {/* Action Buttons (Wishlist & Share) */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-xs shadow-md transition-colors ${
              isWishlisted ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'
            }`}
            title="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              setShareOpen(true);
            }}
            className="p-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-xs shadow-md text-slate-400 hover:text-sky-600 transition-colors"
            title="Share Product"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Image Link */}
        <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1">
              {product.brand} · {product.category}
            </p>
            <Link to={`/product/${product.id}`}>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2 hover:text-sky-600 transition-colors">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="space-y-2">
            {/* Rating */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                <span>{product.rating}</span>
                <Star className="w-3 h-3 fill-white" />
              </div>
              <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
            </div>

            {/* Price & MRP */}
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-slate-900 dark:text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.mrp > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Add to Cart button */}
            <button
              onClick={() => addToCart(product)}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-sky-50 dark:bg-slate-800 hover:bg-sky-600 hover:text-white text-sky-700 dark:text-sky-300 font-semibold text-xs rounded-xl transition-all shadow-xs"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>

      </div>

      <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} product={product} />
    </>
  );
};
