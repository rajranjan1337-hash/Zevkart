import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Star, Heart, ShoppingCart, Truck, ShieldCheck, RefreshCcw, Check, ThumbsUp, Share2 } from 'lucide-react';
import { ShareModal } from '../components/ShareModal';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, reviews, addReview, addToCart, wishlist, toggleWishlist, currentUser, showToast } = useStore();

  const product = products.find(p => p.id === id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(product?.variants?.[0]?.id || '');
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeChecked, setPincodeChecked] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Product not found</h2>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold">
          Back to Home
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const productReviews = reviews.filter(r => r.productId === product.id && r.status === 'approved');

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setPincodeChecked(true);
      showToast('Delivery available within 2-3 business days!', 'success');
    } else {
      showToast('Please enter a valid 6-digit Indian PIN code.', 'error');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      showToast('Please sign in to write a review.', 'error');
      return;
    }
    if (!reviewTitle || !reviewComment) {
      showToast('Please fill out all review fields.', 'error');
      return;
    }
    addReview({
      productId: product.id,
      userId: currentUser.id,
      userName: currentUser.name,
      rating: reviewRating,
      title: reviewTitle,
      comment: reviewComment
    });
    setReviewTitle('');
    setReviewComment('');
  };

  const currentPrice = selectedVariantId && product.variants
    ? product.variants.find(v => v.id === selectedVariantId)?.price || product.price
    : product.price;

  const currentMrp = selectedVariantId && product.variants
    ? product.variants.find(v => v.id === selectedVariantId)?.mrp || product.mrp
    : product.mrp;

  const similarProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Main product view */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 relative">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                  idx === activeImageIndex ? 'border-sky-600 shadow-md' : 'border-slate-200 dark:border-slate-700 opacity-70'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details & Buying module */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-1">
              {product.brand} · {product.category}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {product.name}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              <span>{product.rating}</span>
              <Star className="w-3.5 h-3.5 fill-white" />
            </div>
            <span className="text-xs text-slate-500">{product.reviewCount} Ratings & Reviews</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              ₹{currentPrice.toLocaleString('en-IN')}
            </span>
            {currentMrp > currentPrice && (
              <span className="text-sm text-slate-400 line-through">
                ₹{currentMrp.toLocaleString('en-IN')}
              </span>
            )}
            {product.discount > 0 && (
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-md">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Select Variant / Storage:</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map(v => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${
                      selectedVariantId === v.id
                        ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Quantity:</span>
            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold"
              >
                -
              </button>
              <span className="px-4 py-1.5 text-xs font-bold text-slate-900 dark:text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-2">
            <button
              onClick={() => addToCart(product, selectedVariantId, quantity)}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg transition-colors text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={() => {
                addToCart(product, selectedVariantId, quantity);
                navigate('/checkout');
              }}
              className="flex-1 py-3.5 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-lg transition-colors text-sm"
            >
              Buy Now
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3.5 rounded-2xl border transition-colors ${
                isWishlisted ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-500' : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-400'
              }`}
              title="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
            </button>
            <button
              onClick={() => setShareOpen(true)}
              className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-sky-600 hover:border-sky-500 transition-colors"
              title="Share Product"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} product={product} />

          {/* Pincode Checker */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Truck className="w-4 h-4 text-sky-600" />
              <span>Check Delivery Pincode</span>
            </h4>
            <form onSubmit={handleCheckPincode} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={e => setPincode(e.target.value)}
                placeholder="Enter 6-digit PIN"
                className="flex-1 px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
              />
              <button type="submit" className="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white text-xs font-semibold rounded-xl hover:bg-slate-800">
                Check
              </button>
            </form>
            {pincodeChecked && (
              <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Delivery available by tomorrow, guaranteed free delivery above ₹499.</span>
              </p>
            )}
          </div>

          {/* Highlights */}
          <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Key Highlights</h4>
            <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-400">
              {product.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Specifications Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Specifications & Details</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{product.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key} className="flex justify-between py-2.5 px-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-xs">
              <span className="font-semibold text-slate-500">{key}</span>
              <span className="font-bold text-slate-900 dark:text-white">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews & Ratings Section */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Reviews & Ratings</h3>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{product.rating}</span>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-500' : ''}`} />
                ))}
              </div>
              <span className="text-xs text-slate-400">Based on {product.reviewCount} verified ratings</span>
            </div>
          </div>
        </div>

        {/* Review Submission Form */}
        {currentUser ? (
          <form onSubmit={handleReviewSubmit} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Write a Review</h4>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Rating:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setReviewRating(star)}
                    className="p-1"
                  >
                    <Star className={`w-5 h-5 ${star <= reviewRating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <input
                type="text"
                required
                value={reviewTitle}
                onChange={e => setReviewTitle(e.target.value)}
                placeholder="Review Title (e.g. Excellent product!)"
                className="w-full px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <textarea
                required
                rows={3}
                value={reviewComment}
                onChange={e => setReviewComment(e.target.value)}
                placeholder="Write your detailed experience here..."
                className="w-full px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
              />
            </div>
            <button type="submit" className="px-6 py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-xl shadow-md transition-colors">
              Submit Review
            </button>
          </form>
        ) : (
          <p className="text-xs text-slate-500 italic">Please sign in to write a review.</p>
        )}

        {/* Review List */}
        <div className="space-y-4">
          {productReviews.length === 0 ? (
            <p className="text-xs text-slate-400">No reviews yet. Be the first to review this product!</p>
          ) : (
            productReviews.map(rev => (
              <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{rev.userName}</span>
                    {rev.verified && (
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.date}</span>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-500' : ''}`} />
                  ))}
                </div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">{rev.title}</h5>
                <p className="text-xs text-slate-600 dark:text-slate-300">{rev.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Similar Products You Might Like</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {similarProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
