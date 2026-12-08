import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PageTransition } from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

export const ProductsPage: React.FC = () => {
  const { region } = useStore();
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory || 'All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (urlCategory && CATEGORIES.includes(urlCategory as any)) {
      setSelectedCategory(urlCategory);
    }
  }, [urlCategory]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCategory, search]);

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-[#0B291B] text-[#FAF7F0] py-14 border-b-4 border-[#C9A46B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DFC08A]">
              Complete Pantry Catalog · {region} Delivery
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
              Our Stone-Milled Flours, Grains & Spices
            </h1>
            <p className="text-sm text-[#FAF7F0]/75 mt-3 max-w-xl">
              Every pack is freshly milled and hygienically sealed in Bayswater, Melbourne—0% maida, 0% artificial preservatives.
            </p>
          </div>
          <div className="text-sm font-semibold text-[#DFC08A]">
            Showing {filtered.length} of {PRODUCTS.length} products
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-4 sm:py-5 bg-[#F3EDE0]/95 backdrop-blur-md border-b border-[#C9A46B]/30 sticky top-[64px] sm:top-[72px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <SlidersHorizontal className="w-4 h-4 text-[#006B38] shrink-0 mr-1" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#006B38] text-white shadow-sm'
                    : 'bg-white text-[#1B241E] border border-[#C9A46B]/40 hover:border-[#006B38]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#525E55] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search atta, besan, ragi..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#C9A46B]/50 text-sm focus:outline-none focus:border-[#006B38]"
            />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-14 bg-[#FAF7F0] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#C9A46B]/30">
              <p className="font-serif text-xl font-semibold text-[#0B291B]">
                No products matched “{search}”
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearch('');
                }}
                className="mt-4 px-5 py-2.5 rounded-full bg-[#006B38] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
