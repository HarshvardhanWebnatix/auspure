import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const GlobalSearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const { addToCart } = useStore();

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      ).slice(0, 6)
    : PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B291B]/65 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FAF7F0] rounded-3xl border-2 border-[#C9A46B] shadow-2xl overflow-hidden"
          >
            <div className="p-4 bg-white border-b border-[#C9A46B]/30 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#006B38] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Chakki Atta, Besan, Ragi, Basmati Rice..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#0B291B] focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-[#F3EDE0] text-[#525E55] cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[60vh] overflow-y-auto space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#525E55] px-1">
                {q ? `Results (${matches.length})` : 'Popular Pantry Picks'}
              </p>

              {matches.length === 0 ? (
                <p className="text-sm text-[#525E55] py-8 text-center">
                  No products matched “{query}”.
                </p>
              ) : (
                matches.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-[#C9A46B]/25 hover:border-[#006B38]/50 transition-colors"
                  >
                    <Link
                      to={`/products/${p.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3.5 flex-1 min-w-0"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-12 h-12 object-contain rounded-xl bg-[#FAF7F0] p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-serif text-sm font-bold text-[#0B291B] truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-[#525E55]">
                          {p.category} · {p.weight} ·{' '}
                          <span className="font-bold text-[#006B38]">
                            ${p.price.toFixed(2)} AUD
                          </span>
                        </p>
                      </div>
                    </Link>
                    <button
                      onClick={() => addToCart(p, 1)}
                      className="px-3.5 py-2 rounded-full bg-[#006B38] hover:bg-[#00572D] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="px-5 py-3 bg-[#F3EDE0] border-t border-[#C9A46B]/30 flex items-center justify-between text-xs">
              <span className="text-[#525E55]">25 stone-milled & pantry items</span>
              <Link
                to="/products"
                onClick={onClose}
                className="font-bold text-[#006B38] inline-flex items-center gap-1 hover:underline"
              >
                View Full Catalog <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
