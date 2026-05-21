import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/SkeletonLoader';
import { ArrowRight, Sparkles, Headphones, Layers, Watch, Cpu, Star } from 'lucide-react';

export const Home = () => {
  const { products, loadingProducts, setActivePage, fetchProducts } = useApp();

  const handleCategoryClick = (category) => {
    fetchProducts({ category });
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featured = products.filter(p => p.featured).slice(0, 4);
  const trending = products.filter(p => p.trending).slice(0, 4);

  const categories = [
    { name: 'Audio', icon: Headphones, count: '3 items', desc: 'True Sound' },
    { name: 'Home Decor', icon: Layers, count: '2 items', desc: 'Ambient Lights' },
    { name: 'Wearables', icon: Watch, count: '1 item', desc: 'Smart Devices' },
    { name: 'Accessories', icon: Cpu, count: '2 items', desc: 'Premium Tools' }
  ];

  const testimonials = [
    {
      name: 'Sarah K.',
      role: 'Creative Director',
      rating: 5,
      text: 'AURA products have completely redefined my desk setup. The wood mechanical keyboard is not only a dream to type on, but it is a genuine work of art.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Marcus T.',
      role: 'Software Architect',
      rating: 5,
      text: 'The SoundMax Pro headphones deliver studio-quality acoustics. Noise cancellation is crisp, and the minimalist matte texture looks incredibly sleek.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Elena R.',
      role: 'Interior Designer',
      rating: 5,
      text: 'As a designer, I am highly picky about lighting. The GlowSphere ambient lamp blends seamlessly into the background while casting the most beautiful glow.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="space-y-16 pb-16 animate-fade-in">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 sm:mt-10 py-16 px-6 sm:px-12 md:py-24 md:px-20 border border-slate-800 glow-indigo">
        {/* Floating Abstract Gradients */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-2xl relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold tracking-wider text-indigo-300 uppercase border border-white/5">
            <Sparkles className="w-3.5 h-3.5" />
            Spring Season Collection
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Minimalist Aesthetics. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-350 to-purple-400">
              Maximal Performance.
            </span>
          </h1>
          <p className="text-slate-350 text-sm sm:text-base leading-relaxed max-w-lg">
            Discover a curated collection of ultra-premium smart-home lamps, mechanical accessories, and state-of-the-art audio gear designed for modern workspaces.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                fetchProducts({ sort: 'rating_desc' });
                setActivePage('shop');
              }}
              className="px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-all duration-300 hover:scale-105 shadow-md flex items-center gap-1.5 group"
            >
              Shop Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => {
                fetchProducts();
                setActivePage('shop');
              }}
              className="px-6 py-3 rounded-xl bg-transparent border border-white/30 text-white font-semibold text-sm hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              Explore Products
            </button>
          </div>
        </div>
      </section>

      {/* 2. Trending Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center md:text-left md:flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Trending Categories
            </h2>
            <p className="text-slate-450 dark:text-zinc-555 text-sm mt-1">
              Explore products organized by specific functional lifestyles.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={idx}
                onClick={() => handleCategoryClick(cat.name)}
                className="group relative cursor-pointer p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 hover:shadow-lg transition-all duration-350 overflow-hidden text-center md:text-left"
              >
                <div className="inline-flex p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300 mb-4">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white tracking-tight">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-450 dark:text-zinc-500 mt-1">
                  {cat.desc}
                </p>
                <div className="absolute right-4 bottom-4 text-slate-300 dark:text-zinc-800 group-hover:text-indigo-500 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Products Shelf */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Products
            </h2>
            <p className="text-slate-450 dark:text-zinc-555 text-sm mt-1">
              Top design releases crafted for high-performance comfort.
            </p>
          </div>
          <button 
            onClick={() => {
              fetchProducts();
              setActivePage('shop');
            }} 
            className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 hover:underline flex items-center gap-1"
          >
            All Products
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loadingProducts ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Promotion Banner */}
      <section className="bg-indigo-600 dark:bg-indigo-700 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 py-10 px-6 sm:px-12 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-550 via-indigo-600 to-indigo-750 opacity-50" />
        <div className="space-y-2 text-center md:text-left relative z-10">
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Special Launch Discount
          </h3>
          <p className="text-xs sm:text-sm text-indigo-100 max-w-md">
            Get 10% off your initial transaction today. Use code <span className="font-mono bg-indigo-850 px-2 py-0.5 rounded text-white font-bold">AURA10</span> at checkout.
          </p>
        </div>
        <button
          onClick={() => {
            fetchProducts();
            setActivePage('shop');
          }}
          className="relative z-10 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-indigo-600 text-xs sm:text-sm font-bold shadow-md transition-all duration-300 hover:scale-105 shrink-0"
        >
          Activate Discount
        </button>
      </section>

      {/* 5. Trending Shelf */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Best Sellers
            </h2>
            <p className="text-slate-450 dark:text-zinc-555 text-sm mt-1">
              The products customer reviews highlight as most essential.
            </p>
          </div>
        </div>

        {loadingProducts ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trending.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 6. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            What Customers Say
          </h2>
          <p className="text-slate-450 dark:text-zinc-555 text-xs sm:text-sm mt-2">
            Thousands of writers, engineers, and creators trust AURA tools every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-zinc-850">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200/50"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-450 dark:text-zinc-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
