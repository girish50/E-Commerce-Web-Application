import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Star, ShoppingCart, Plus } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { 
    addToCart, 
    wishlist, 
    toggleWishlist, 
    setSelectedProductId, 
    setActivePage 
  } = useApp();

  const isLiked = wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;

  const navigateToDetails = () => {
    setSelectedProductId(product.id);
    setActivePage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 shadow-sm hover:shadow-xl dark:hover:shadow-indigo-500/5 transition-all duration-500 overflow-hidden"
    >
      {/* Product Image Section */}
      <div className="relative aspect-square overflow-hidden bg-slate-50 dark:bg-zinc-950">
        
        {/* Wishlist Heart Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md text-slate-400 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 hover:scale-110 active:scale-95 shadow-sm transition-all duration-300"
          aria-label="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 transition-all duration-300 ${isLiked ? 'fill-rose-500 text-rose-500 scale-105' : ''}`} />
        </button>

        {/* Stock Status Tag */}
        {outOfStock ? (
          <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase rounded-full bg-rose-500 text-white shadow-sm">
            Out of Stock
          </span>
        ) : product.stock < 10 ? (
          <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase rounded-full bg-amber-500 text-white shadow-sm animate-pulse">
            Only {product.stock} left
          </span>
        ) : null}

        {/* Thumbnail Click Area */}
        <div 
          onClick={navigateToDetails}
          className="w-full h-full cursor-pointer overflow-hidden"
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        {/* Quick Add To Cart Button (Overlay on hover) */}
        {!outOfStock && (
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-slate-900/60 to-transparent flex justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
              className="p-3.5 rounded-xl bg-white hover:bg-indigo-600 text-slate-900 hover:text-white shadow-lg transform transition-all duration-300 hover:scale-105 flex items-center gap-1.5 font-semibold text-xs"
            >
              <Plus className="w-4 h-4" />
              Quick Add
            </button>
          </div>
        )}
      </div>

      {/* Info Details Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="cursor-pointer" onClick={navigateToDetails}>
          {/* Category & Rating */}
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 dark:text-zinc-500">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <span className="text-xs font-semibold">{product.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1 mb-1">
            {product.title}
          </h3>

          {/* Short description preview */}
          <p className="text-xs text-slate-400 dark:text-zinc-450 line-clamp-2 leading-relaxed mb-3">
            {product.description}
          </p>
        </div>

        {/* Pricing & Add to Cart button */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100 dark:border-zinc-850">
          <span className="text-base font-extrabold text-slate-950 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={() => outOfStock ? navigateToDetails() : addToCart(product, 1)}
            className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1 text-xs font-semibold transition-all ${
              outOfStock 
                ? 'bg-slate-150 hover:bg-slate-200 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400' 
                : 'bg-slate-900 hover:bg-indigo-650 text-white dark:bg-zinc-800 dark:hover:bg-indigo-500'
            }`}
          >
            {outOfStock ? 'View Details' : (
              <>
                <Plus className="w-3 h-3" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
