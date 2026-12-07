import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Eye, Heart } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../context/StoreContext';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group bg-white rounded-3xl border border-[#C9A46B]/30 shadow-xs hover:shadow-xl hover:border-[#006B38]/40 transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Image Stage */}
      <div className="relative aspect-[4/3] bg-gradient-to-b from-[#FAF7F0] to-[#F3EDE0] p-6 flex items-center justify-center overflow-hidden">
        {product.badge && (
          <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#B81D24] text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#0B291B] border border-[#C9A46B]/40">
          {product.weight}
        </span>

        {/* Floating Quick-Actions */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => toggleWishlist(product)}
            aria-label={`Save ${product.name}`}
            className={`p-2 rounded-full border shadow-sm transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-[#B81D24] border-[#B81D24] text-white'
                : 'bg-white/95 border-[#C9A46B]/40 text-[#0B291B] hover:text-[#B81D24]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="p-2 rounded-full bg-white/95 border border-[#C9A46B]/40 text-[#0B291B] hover:bg-[#006B38] hover:text-white hover:border-[#006B38] shadow-sm transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="h-full w-full flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-108 drop-shadow-md"
          />
        </Link>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#006B38]">
          {product.category}
        </span>
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-serif text-lg font-semibold text-[#1B241E] mt-1 group-hover:text-[#006B38] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#525E55] mt-1.5 line-clamp-2 leading-relaxed flex-1">
          {product.shortDesc}
        </p>

        <div className="mt-5 pt-4 border-t border-[#F3EDE0] flex items-center justify-between gap-3">
          <div>
            <span className="text-lg font-bold text-[#0B291B]">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-[11px] text-[#525E55] ml-1">AUD</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="p-2.5 rounded-full border border-[#C9A46B]/50 text-[#0B291B] hover:bg-[#F3EDE0] transition-colors"
              aria-label={`View ${product.name}`}
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => addToCart(product, 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#006B38] hover:bg-[#00572D] text-white text-xs font-semibold transition-all shadow-xs hover:shadow cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
