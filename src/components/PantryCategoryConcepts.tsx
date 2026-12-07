import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCw } from 'lucide-react';

interface PantryCategoryItem {
  num: string;
  name: string;
  shortName: string;
  filterCategory: string;
  count: string;
  priceFrom: string;
  millingNote: string;
  img: string;
  secondaryImg: string;
  weights: string[];
  varieties: string[];
}

const PANTRY_DIAL_CATEGORIES: PantryCategoryItem[] = [
  {
    num: '01',
    name: 'Atta & Flours',
    shortName: 'Atta & Flours',
    filterCategory: 'Atta & Flours',
    count: '12 Stone-Milled Varieties',
    priceFrom: 'From $4.99 AUD',
    millingNote:
      'Slow Australian stone-chakki milling preserves natural germ oil and wheat sweetness so rotis stay pillowy for hours—zero maida or bleaching agents.',
    img: '/images/products/chakki-atta-10kg.png',
    secondaryImg: '/images/products/coarse-atta-10kg.png',
    weights: ['1kg', '5kg', '10kg'],
    varieties: ['Fine Chakki', 'Coarse Bati', 'Bhakri Atta', 'Makki, Bajra & Ragi'],
  },
  {
    num: '02',
    name: 'Besan & Laddoo',
    shortName: 'Besan',
    filterCategory: 'Besan & Laddoo',
    count: '4 Pure Chana Dal Varieties',
    priceFrom: 'From $4.99 AUD',
    millingNote:
      '100% pure split chickpea dal with zero pea starch fillers—delivers vibrant golden froth in pakoras and rich nutty roast for festive danedar laddoo.',
    img: '/images/products/besan-laddoo-2kg.png',
    secondaryImg: '/images/products/besan-1kg.png',
    weights: ['1kg', '2kg', '5kg'],
    varieties: ['Pure Fine Besan', 'Danedar Laddoo Besan', '5kg Catering'],
  },
  {
    num: '03',
    name: 'Whole Grains',
    shortName: 'Whole Grains',
    filterCategory: 'Whole Grains',
    count: '4 Triple-Cleaned Sacks',
    priceFrom: 'From $17.99 AUD',
    millingNote:
      'Gravity-sorted and triple machine-cleaned whole kernels ready for soaking, sprouting, steaming, or fresh home chakki grinding.',
    img: '/images/products/wheat-grain-25kg.png',
    secondaryImg: '/images/products/ragi-grain-5kg.png',
    weights: ['5kg', '25kg'],
    varieties: ['25kg Wheat Sack', 'Ragi Grain', 'Jawar', 'Bajra'],
  },
  {
    num: '04',
    name: 'Spices & Seeds',
    shortName: 'Spices',
    filterCategory: 'Spices & Seeds',
    count: '3 Cold-Ground Aromatics',
    priceFrom: 'From $9.99 AUD',
    millingNote:
      'Low-temperature micro-batch grinding locks volatile botanical oils and deep natural colour without artificial dyes or fillers.',
    img: '/images/products/turmeric-powder.png',
    secondaryImg: '/images/products/coriander-powder.png',
    weights: ['1kg', '2kg'],
    varieties: ['Haldi Turmeric', 'Dhaniya Powder', 'Bold Jeera'],
  },
  {
    num: '05',
    name: 'Basmati Rice',
    shortName: 'Basmati',
    filterCategory: 'Rice',
    count: 'Aged Extra-Long 5kg',
    priceFrom: 'Only $18.99 AUD',
    millingNote:
      'Naturally matured vintage grains that elongate up to 3x when steamed, releasing unmistakable floral aroma with non-sticky separation.',
    img: '/images/products/basmati-rice-5kg.png',
    secondaryImg: '/images/products/jeera-1kg.png',
    weights: ['5kg'],
    varieties: ['Aged Extra-Long 5kg', 'Biryani & Daily Kitchen Grade'],
  },
];

export const PantryCategoryConcepts: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = PANTRY_DIAL_CATEGORIES[activeIdx];
  const dialAngle = -(activeIdx * 72);

  return (
    <section className="py-16 sm:py-22 bg-[#F3EDE0]/65 border-b border-[#C9A46B]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#C9A46B]/45 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#006B38]">
              25+ Pure Staples · Interactive Stone Mill
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B291B] mt-2 tracking-tight">
              Explore by Pantry Category
            </h2>
          </div>

          <Link
            to="/rate-list"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006B38] hover:text-[#0B291B] transition-colors shrink-0"
          >
            <span>View Official Rate List</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Interactive Segmented Circular Chakki Wheel */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-[330px] h-[330px] sm:w-[420px] sm:h-[420px] flex items-center justify-center">
              {/* Fixed 12-o'clock Brass Alignment Marker */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
                <span className="px-2.5 py-0.5 rounded-full bg-[#0B291B] text-[#DFC08A] text-[9px] font-mono font-bold uppercase tracking-widest shadow">
                  Selected
                </span>
                <div className="w-0 h-0 border-l-[7px] border-r-[7px] border-t-[9px] border-l-transparent border-r-transparent border-t-[#0B291B]" />
              </div>

              {/* Rotating Outer Brass & Botanical-Pine Stone Mill Ring */}
              <motion.div
                animate={{ rotate: dialAngle }}
                transition={{ type: 'spring', stiffness: 115, damping: 18, mass: 1.1 }}
                className="absolute inset-4 rounded-full border-2 border-dashed border-[#C9A46B]/70 bg-gradient-to-br from-[#0B291B] to-[#133824] shadow-[0_28px_60px_-18px_rgba(11,41,27,0.5)]"
              >
                {/* Engraved concentric stone rings */}
                <div className="absolute inset-6 rounded-full border border-[#DFC08A]/25" />
                <div className="absolute inset-16 rounded-full border border-[#DFC08A]/15" />

                {/* 5 Radial Nodes arranged evenly around the mill wheel (72 deg apart) */}
                {PANTRY_DIAL_CATEGORIES.map((cat, idx) => {
                  const deg = idx * 72 - 90;
                  const rad = (deg * Math.PI) / 180;
                  const radiusPct = 42;
                  const left = `${50 + radiusPct * Math.cos(rad)}%`;
                  const top = `${50 + radiusPct * Math.sin(rad)}%`;
                  const isSelected = idx === activeIdx;

                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      style={{ left, top }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer focus:outline-none"
                    >
                      {/* Counter-rotate the node badge so label text stays upright */}
                      <motion.div
                        animate={{ rotate: -dialAngle }}
                        transition={{ type: 'spring', stiffness: 115, damping: 18, mass: 1.1 }}
                        className={`px-3 py-2 rounded-2xl border text-center transition-colors shadow-lg ${
                          isSelected
                            ? 'bg-[#DFC08A] text-[#0B291B] border-white ring-2 ring-[#DFC08A]/50'
                            : 'bg-[#FAF7F0] text-[#0B291B] border-[#C9A46B]/60 hover:bg-white'
                        }`}
                      >
                        <span className="block font-mono text-[10px] font-bold opacity-75">
                          {cat.num}
                        </span>
                        <span className="block font-serif text-xs sm:text-sm font-bold whitespace-nowrap">
                          {cat.shortName}
                        </span>
                      </motion.div>
                    </button>
                  );
                })}
              </motion.div>

              {/* Stationary Center Arched Niche Displaying Active Product */}
              <div className="relative z-20 w-[165px] h-[205px] sm:w-[195px] sm:h-[235px] rounded-t-[100px] rounded-b-[28px] bg-[#FAF7F0] border-2 border-[#DFC08A] shadow-2xl flex flex-col items-center justify-center p-4 overflow-hidden">
                <div className="absolute inset-x-5 bottom-4 h-4 rounded-full bg-[#0B291B]/12 blur-md" />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.name}
                    src={activeItem.img}
                    alt={activeItem.name}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)', y: 12 }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
                    exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', y: -12 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 max-h-[145px] sm:max-h-[168px] w-auto object-contain mix-blend-multiply drop-shadow-lg"
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Quick Wheel Step Controls */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {PANTRY_DIAL_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#0B291B] text-[#DFC08A] shadow-sm'
                      : 'bg-white text-[#0B291B]/75 border border-[#C9A46B]/40 hover:border-[#0B291B]'
                  }`}
                >
                  {cat.num} · {cat.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Editorial Details Stage */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.name}
                initial={{ opacity: 0, clipPath: 'inset(0% 14% 0% 0%)', filter: 'blur(5px)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', filter: 'blur(0px)' }}
                exit={{ opacity: 0, clipPath: 'inset(0% 0% 0% 14%)', filter: 'blur(4px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#C9A46B]/45 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#006B38]">
                    <RotateCw className="w-3.5 h-3.5" />
                    {activeItem.num} · {activeItem.count}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FAF7F0] border border-[#C9A46B]/45 text-xs font-bold text-[#0B291B]">
                    {activeItem.priceFrom}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B291B] mt-3">
                  {activeItem.name}
                </h3>
                <p className="mt-3 text-sm text-[#525E55] leading-relaxed">
                  {activeItem.millingNote}
                </p>

                {/* Included Varieties */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeItem.varieties.map((v) => (
                    <span
                      key={v}
                      className="px-3 py-1 rounded-full bg-[#006B38]/8 border border-[#006B38]/20 text-[11px] font-semibold text-[#0B291B]"
                    >
                      {v}
                    </span>
                  ))}
                </div>

                {/* Available Pack Weights + Secondary Pack */}
                <div className="mt-5 pt-5 border-t border-[#C9A46B]/30 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#525E55]">
                      Available Pack Weights
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {activeItem.weights.map((w) => (
                        <span
                          key={w}
                          className="px-3 py-1 rounded-lg bg-[#FAF7F0] border border-[#C9A46B]/40 text-xs font-mono font-bold text-[#0B291B]"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-[#FAF7F0] border border-[#C9A46B]/35 p-1.5 flex items-center justify-center">
                    <img
                      src={activeItem.secondaryImg}
                      alt={activeItem.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-auto object-contain mix-blend-multiply"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/products?category=${encodeURIComponent(activeItem.filterCategory)}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0B291B] text-white hover:bg-[#006B38] text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Browse {activeItem.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
