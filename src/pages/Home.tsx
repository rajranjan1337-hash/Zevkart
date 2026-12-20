import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export const Home: React.FC = () => {
  const { products, categories, brands, heroSlides } = useStore();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const smartphones = products.filter(p => p.category === 'Smartphones');
  const freshVeg = products.filter(p => p.category === 'Groceries / Fresh Veg');

  return (
    <div className="space-y-12 pb-16">
      
      {/* Hero Banner Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-900 min-h-[380px] sm:min-h-[440px] flex items-center">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center bg-gradient-to-r ${slide.bgColor} ${
                idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
                <div className="space-y-4 text-white z-10">
                  <span className="inline-block bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-md">
                    {slide.badge}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-base text-sky-100 max-w-lg">
                    {slide.subtitle}
                  </p>
                  <div>
                    <Link
                      to={slide.link}
                      className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-sky-50 font-bold px-6 py-3 rounded-2xl shadow-lg transition-colors"
                    >
                      <span>{slide.buttonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="flex justify-center">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="max-h-72 sm:max-h-96 object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Carousel Arrows */}
          <button
            onClick={() => setCurrentSlide(prev => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide(prev => (prev + 1) % heroSlides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentSlide ? 'bg-white w-6' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Section 1: Grab the best deal on Smartphones */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Grab the best deal on Smartphones
          </h2>
          <Link
            to="/category/smartphones"
            className="text-sm font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {smartphones.slice(0, 5).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Section 2: Shop From Top Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Shop From Top Categories
          </h2>
          <span className="text-xs text-slate-400">Explore widest range</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              onClick={() => navigate(`/category/${cat.slug}`)}
              className="group bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col items-center text-center gap-3"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden bg-sky-50 dark:bg-slate-800 p-2 shadow-inner group-hover:scale-105 transition-transform">
                <img src={cat.iconUrl || cat.image || 'https://picsum.photos/seed/cat/200/200'} alt={cat.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <h3 className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-sky-600 transition-colors">
                {cat.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Top Electronics Brands */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Top Electronics Brands
          </h2>
          <span className="text-xs text-slate-400">Authorized official stores</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {brands.map(brand => (
            <div
              key={brand.id}
              onClick={() => navigate(`/search?q=${brand.name}`)}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer aspect-[16/7] bg-slate-900"
            >
              <img
                src={brand.bannerUrl}
                alt={brand.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">{brand.discountText}</span>
                <h3 className="text-2xl font-bold text-white">{brand.name} Store</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Fresh Vegetables */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Fresh Vegetables & Groceries
          </h2>
          <Link
            to="/category/groceries"
            className="text-sm font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {freshVeg.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

    </div>
  );
};
