import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductDetailsSkeleton } from '../components/SkeletonLoader';
import { ArrowLeft, Star, ShoppingBag, CreditCard, User, Heart, MessageSquare } from 'lucide-react';

export const ProductDetails = () => {
  const {
    selectedProductId,
    setActivePage,
    addToCart,
    wishlist,
    toggleWishlist,
    addReview,
    API_BASE_URL
  } = useApp();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // description, reviews
  
  // Review Form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewerRating] = useState(5);
  const [reviewComment, setReviewerComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchProductDetails = async () => {
    if (!selectedProductId) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/products/${selectedProductId}`);
      const data = await res.json();
      if (res.ok) {
        setProduct(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
    setQuantity(1);
  }, [selectedProductId]);

  const handleQuantityChange = (val) => {
    if (val < 1) return;
    if (val > product.stock) return;
    setQuantity(val);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setActivePage('checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    
    setSubmittingReview(true);
    const success = await addReview(product.id, {
      name: reviewerName,
      rating: reviewRating,
      comment: reviewComment
    });

    if (success) {
      setReviewerName('');
      setReviewerRating(5);
      setReviewerComment('');
      // Refetch details to see new review
      fetchProductDetails();
    }
    setSubmittingReview(false);
  };

  if (loading) return <ProductDetailsSkeleton />;
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Product not found</h3>
        <button 
          onClick={() => setActivePage('shop')} 
          className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1 mx-auto hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </button>
      </div>
    );
  }

  const isLiked = wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      
      {/* Back Button */}
      <button
        onClick={() => setActivePage('shop')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Shop
      </button>

      {/* Main product block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image Container */}
        <div className="rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-4 shadow-sm flex items-center justify-center aspect-[4/3] md:aspect-square relative group">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover rounded-2xl transition-transform duration-500 hover:scale-[1.02]"
          />
          <button
            onClick={() => toggleWishlist(product.id)}
            className="absolute top-8 right-8 p-3 rounded-full bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md text-slate-400 hover:text-rose-500 hover:scale-110 active:scale-95 shadow-md transition-all duration-300"
          >
            <Heart className={`w-5 h-5 transition-colors ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Right Column: Metadata Details */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-extrabold text-slate-400 dark:text-zinc-500">
              {product.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-905 dark:text-white tracking-tight">
              {product.title}
            </h1>
            
            {/* Reviews summary */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <span className="text-sm font-bold">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-slate-300 dark:text-zinc-700">|</span>
              <button 
                onClick={() => {
                  setActiveTab('reviews');
                  const target = document.getElementById('details-tabs');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs text-slate-450 dark:text-zinc-450 hover:text-indigo-600 hover:underline flex items-center gap-1 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                {product.reviews?.length || 0} reviews
              </button>
            </div>
          </div>

          {/* Pricing */}
          <div className="text-3xl font-extrabold text-slate-950 dark:text-white pt-2 border-t border-slate-100 dark:border-zinc-850">
            ${product.price.toFixed(2)}
          </div>

          {/* Short description */}
          <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Stock Availability status */}
          <div className="pt-2">
            {outOfStock ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs font-semibold">
                Out of Stock
              </span>
            ) : product.stock < 10 ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 text-xs font-semibold animate-pulse">
                Low Stock: Only {product.stock} items left
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                In Stock & Ready to Ship
              </span>
            )}
          </div>

          {/* Quantity Controls & Checkout buttons */}
          {!outOfStock && (
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-zinc-850">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-500 uppercase">Quantity</span>
                <div className="flex items-center bg-slate-100 dark:bg-zinc-800 rounded-xl p-1 border border-slate-200/20 dark:border-zinc-700/30">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="p-2 rounded-lg hover:bg-white dark:hover:bg-zinc-700 text-slate-500 dark:text-zinc-400 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-slate-800 dark:text-zinc-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="p-2 rounded-lg hover:bg-white dark:hover:bg-zinc-700 text-slate-500 dark:text-zinc-400 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 py-3.5 rounded-xl bg-slate-900 hover:bg-indigo-650 dark:bg-zinc-800 dark:hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] shadow-md glow-indigo-dark"
                >
                  <CreditCard className="w-4 h-4" />
                  Buy It Now
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Tabs Section: Specifications & Reviews */}
      <div id="details-tabs" className="mt-16 pt-8 border-t border-slate-200/50 dark:border-zinc-800/50">
        <div className="flex gap-6 border-b border-slate-100 dark:border-zinc-850 pb-px mb-8">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-3 text-sm font-bold tracking-tight border-b-2 transition-all ${
              activeTab === 'description'
                ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-400 dark:text-zinc-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-sm font-bold tracking-tight border-b-2 transition-all ${
              activeTab === 'reviews'
                ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-400 dark:text-zinc-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Reviews ({product.reviews?.length || 0})
          </button>
        </div>

        {/* Tab Panel contents */}
        {activeTab === 'description' ? (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/50 dark:border-zinc-800/40 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Product Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              <div className="flex justify-between py-2.5 border-b border-slate-100 dark:border-zinc-850">
                <span className="font-semibold text-slate-450">Design Aesthetics</span>
                <span>Minimalist / Premium</span>
              </div>
              <div className="flex justify-between py-2.5 border-b border-slate-100 dark:border-zinc-850">
                <span className="font-semibold text-slate-450">Warranty Cover</span>
                <span>1 Year Manufacture</span>
              </div>
              <div className="flex justify-between py-2.5 border-b border-slate-100 dark:border-zinc-850">
                <span className="font-semibold text-slate-450">Origin Source</span>
                <span>USA Design Lab</span>
              </div>
              <div className="flex justify-between py-2.5 border-b border-slate-100 dark:border-zinc-850">
                <span className="font-semibold text-slate-450">Category Type</span>
                <span>{product.category}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-4">
              {(!product.reviews || product.reviews.length === 0) ? (
                <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-2xl p-8 text-center text-slate-400 dark:text-zinc-500 text-xs">
                  No reviews submitted yet for this product. Be the first to share your thoughts!
                </div>
              ) : (
                product.reviews.map(review => (
                  <div 
                    key={review.id}
                    className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-2xl p-6 shadow-sm space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs uppercase">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 dark:text-white">{review.name}</h4>
                          <span className="text-[10px] text-slate-400">Verified Buyer</span>
                        </div>
                      </div>
                      <div className="flex gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star 
                            key={idx} 
                            className={`w-3.5 h-3.5 ${
                              idx < review.rating ? 'fill-amber-500 text-amber-500' : 'text-slate-200 dark:text-zinc-800'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Write a Review Form */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Write a Review</h3>
              
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                
                {/* Rating selection stars */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Your Rating</label>
                  <div className="flex gap-1.5">
                    {Array.from({ length: 5 }).map((_, idx) => {
                      const ratingVal = idx + 1;
                      return (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => setReviewerRating(ratingVal)}
                          className="p-0.5 text-amber-500 focus:outline-none transition-transform hover:scale-110"
                        >
                          <Star 
                            className={`w-6 h-6 ${
                              ratingVal <= reviewRating ? 'fill-amber-500 text-amber-500' : 'text-slate-200 dark:text-zinc-800'
                            }`} 
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name-input" className="text-xs font-bold text-slate-500 uppercase">Name</label>
                  <input
                    id="name-input"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-800 dark:text-zinc-200"
                  />
                </div>

                {/* Comment */}
                <div className="space-y-1.5">
                  <label htmlFor="comment-input" className="text-xs font-bold text-slate-500 uppercase">Comment</label>
                  <textarea
                    id="comment-input"
                    rows="4"
                    required
                    placeholder="Describe your product experience..."
                    value={reviewComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-800 dark:text-zinc-200 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  Submit Review
                </button>

              </form>
            </div>

          </div>
        )}
      </div>

    </div>
  );
};
