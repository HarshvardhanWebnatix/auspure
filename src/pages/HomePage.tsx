import React, { useState, useEffect, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Leaf,
  ShieldCheck,
  Sparkles,
  Wheat,
  Quote,
  XCircle,
  Star,
  ShoppingBag,
  MessageCircle,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND_INFO, TESTIMONIALS } from '../data/content';
import { ProductCard } from '../components/ProductCard';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { DeferredViewportSection } from '../components/DeferredViewportSection';
import { FadeIn, PageTransition } from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

const MillingShowcase = lazy(() =>
  import('../components/MillingShowcase').then((m) => ({ default: m.MillingShowcase }))
);
const PantryCategoryConcepts = lazy(() =>
  import('../components/PantryCategoryConcepts').then((m) => ({
    default: m.PantryCategoryConcepts,
  }))
);

export const HomePage: React.FC = () => {
  const { region, addToCart } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const [activeFlourIdx, setActiveFlourIdx] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPackIdx, setHeroPackIdx] = useState(0);
  const [heroPackPaused, setHeroPackPaused] = useState(false);

  const HERO_FEATURED_PACKS = [
    {
      id: 'chakki-atta-10kg',
      slug: 'chakki-atta-10kg',
      label: 'Signature Pack',
      name: 'Chakki Atta · 10kg',
      price: '$14.99 AUD',
      image: '/images/brand/hero-bag.png',
    },
    {
      id: 'besan-1kg',
      slug: 'besan-1kg',
      label: '100% Chana Dal',
      name: 'Pure Besan · 1kg',
      price: '$4.99 AUD',
      image: '/images/products/besan-1kg.png',
    },
    {
      id: 'basmati-rice-5kg',
      slug: 'basmati-rice-5kg',
      label: 'Extra Long Grain',
      name: 'Basmati Rice · 5kg',
      price: '$18.99 AUD',
      image: '/images/products/basmati-rice-5kg.png',
    },
    {
      id: 'besan-laddoo-1kg',
      slug: 'besan-laddoo-1kg',
      label: 'Danedar Coarse',
      name: 'Besan Laddoo · 1kg',
      price: '$5.99 AUD',
      image: '/images/products/besan-laddoo-1kg.png',
    },
    {
      id: 'coarse-atta-10kg',
      slug: 'coarse-atta-10kg',
      label: 'Stone-Milled',
      name: 'Coarse Atta · 10kg',
      price: '$14.99 AUD',
      image: '/images/products/coarse-atta-10kg.png',
    },
  ];

  const HERO_SLIDES = [
    {
      image: '/images/hero/hero-wheat-field.jpg',
      label: '01 · Australian Wheat Harvest',
    },
    {
      image: '/images/hero/hero-stone-mill.jpg',
      label: '02 · Traditional Stone Chakki',
    },
    {
      image: '/images/hero/hero-fresh-roti.jpg',
      label: '03 · Fresh Whole-Wheat Rotis',
    },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [HERO_SLIDES.length]);

  useEffect(() => {
    if (heroPackPaused) return;
    const id = setInterval(() => {
      setHeroPackIdx((prev) => (prev + 1) % HERO_FEATURED_PACKS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [heroPackPaused, HERO_FEATURED_PACKS.length]);

  const activeHeroPack = HERO_FEATURED_PACKS[heroPackIdx];
  const prevHeroPackIdx =
    (heroPackIdx - 1 + HERO_FEATURED_PACKS.length) % HERO_FEATURED_PACKS.length;
  const nextHeroPackIdx = (heroPackIdx + 1) % HERO_FEATURED_PACKS.length;
  const matchedCatalogProduct =
    PRODUCTS.find((p) => p.id === activeHeroPack.id) || PRODUCTS[1];

  const flourGuide = [
    {
      name: 'Fine Chakki Atta',
      grind: 'Silky Fine Stone-Grind',
      bestFor: 'Soft Phulkas, Rotis, Parathas & Pooran Poli',
      nutrition: 'High Natural Bran · 0% Maida · High Water Absorption',
      note: 'Slow stone-milled to keep rotis soft in your lunchbox even hours later.',
      slug: 'fine-chakki-atta',
      image: '/images/products/fine-chakki-atta.jpeg',
      softness: 98,
      fibre: 94,
    },
    {
      name: 'Coarse Atta',
      grind: 'Hearty Coarse Stone-Grind',
      bestFor: 'Dal Bati, Churma, Tandoori Roti & Rustic Loaves',
      nutrition: 'Extra Bran Texture · 100% Australian Wheat',
      note: 'Retains maximum kernel structure for a rich, nutty bite.',
      slug: 'coarse-atta-10kg',
      image: '/images/products/coarse-atta-10kg.png',
      softness: 88,
      fibre: 99,
    },
    {
      name: 'Bhakri Atta',
      grind: 'Authentic Granular Bhakri Grade',
      bestFor: 'Crisp Maharashtrian & Gujarati Bhakris',
      nutrition: 'Zero Preservatives · High Dietary Fibre',
      note: 'Engineered so bhakris roast crisp on the tawa without crumbling.',
      slug: 'bhakri-atta',
      image: '/images/products/bhakri-atta.jpg',
      softness: 84,
      fibre: 96,
    },
    {
      name: 'Pure Chana Dal Besan',
      grind: 'Micro-Fine & Danedar Coarse Grades',
      bestFor: 'Kadhi Pakora, Dhokla, Chilla & Besan Laddoo',
      nutrition: '100% Pure Chana Dal · Rich Plant Protein',
      note: 'Never blended with split peas—vibrant golden hue and crisp fry.',
      slug: 'besan-1kg',
      image: '/images/products/besan-1kg.png',
      softness: 95,
      fibre: 92,
    },
  ];
  const activeFlour = flourGuide[activeFlourIdx];

  // Subtle 3D tilt for the hero product showcase
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-180, 180], [7, -7]);
  const rotateY = useTransform(mouseX, [-180, 180], [-7, 7]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };
  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const marqueeItems = [
    '100% Australian Grown Wheat',
    '0% Maida Guarantee',
    '450+ Tons Monthly Capacity',
    'Traditional Stone-Milled Chakki',
    'Zero Human Touch Automated Plant',
    '100% Pure Chana Dal Besan',
    'Fresh Delivery Across Melbourne & Sydney',
  ];

  return (
    <PageTransition>
      {/* HERO SECTION WITH 3-IMAGE CROSS-DISSOLVE BACKGROUND */}
      <section className="relative overflow-hidden bg-[#0B291B] text-[#FAF7F0] -mt-[84px] pt-28 pb-20 lg:pt-32 lg:pb-24 border-b border-[#C9A46B]/40">
        {/* Cross-Dissolve + Gentle Ken Burns Background Images */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={HERO_SLIDES[heroSlide].image}
              src={HERO_SLIDES[heroSlide].image}
              alt={HERO_SLIDES[heroSlide].label}
              decoding="async"
              fetchPriority={heroSlide === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.4, ease: 'easeInOut' },
                scale: { duration: 6.5, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          {/* Lightened Botanical Pine Scrim so HD photos shine clearly */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B291B]/72 via-[#0B291B]/42 to-[#0B291B]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B291B]/45 via-transparent to-[#0B291B]/15" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#006B38]/70 backdrop-blur-xs border border-[#DFC08A]/45 text-[#DFC08A] text-xs font-bold uppercase tracking-wider"
            >
              <Wheat className="w-3.5 h-3.5" />
              100% Australian Grown & Stone-Milled in Melbourne
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight drop-shadow-sm"
            >
              Taste the Purity of{' '}
              <span className="text-[#DFC08A] italic font-semibold">
                Australian
              </span>{' '}
              Stone-Milled Grains.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg text-[#FAF7F0]/90 max-w-xl leading-relaxed"
            >
              Crafted with 25+ years of milling heritage in Bayswater, VIC. Our{' '}
              <strong className="text-white font-semibold">0% Maida</strong>{' '}
              Chakki Atta and{' '}
              <strong className="text-white font-semibold">
                100% Chana Dal Besan
              </strong>{' '}
              keep your rotis softer for longer—delivered fresh across{' '}
              <span className="underline decoration-[#DFC08A] decoration-2 underline-offset-4 font-semibold text-[#DFC08A]">
                {region}
              </span>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#C9A46B] hover:bg-[#DFC08A] text-[#0B291B] font-bold text-sm shadow-xl transition-all hover:-translate-y-0.5"
              >
                Explore All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/10 backdrop-blur-xs border border-[#DFC08A]/50 text-white hover:bg-white/20 font-semibold text-sm transition-all"
              >
                Our Milling Story
              </Link>
            </motion.div>

            {/* Trust Metrics + Scene Switcher */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-white/15"
            >
              <div className="grid grid-cols-3 gap-6 sm:gap-8">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#DFC08A]">
                    <AnimatedCounter target={450} suffix="T" />
                  </p>
                  <p className="text-xs text-[#FAF7F0]/75 mt-0.5">Monthly Capacity</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#DFC08A]">
                    0%
                  </p>
                  <p className="text-xs text-[#FAF7F0]/75 mt-0.5">Maida or Fillers</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#DFC08A]">
                    <AnimatedCounter target={25} suffix="+" />
                  </p>
                  <p className="text-xs text-[#FAF7F0]/75 mt-0.5">Years Heritage</p>
                </div>
              </div>

              {/* Interactive Background Scene Indicator */}
              <div className="flex items-center gap-2 bg-[#0B291B]/70 backdrop-blur-xs px-3.5 py-2 rounded-full border border-[#C9A46B]/35 self-start sm:self-auto">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.label}
                    onClick={() => setHeroSlide(idx)}
                    aria-label={s.label}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      heroSlide === idx
                        ? 'w-7 bg-[#DFC08A]'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
                <span className="text-[11px] font-medium text-[#DFC08A] ml-1.5 hidden sm:inline">
                  {HERO_SLIDES[heroSlide].label}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Multi-Product 3D Showcase Podium (3 Simultaneous Packs + Interactive Switcher) */}
          <div
            onMouseMove={handleHeroMouseMove}
            onMouseEnter={() => setHeroPackPaused(true)}
            onMouseLeave={() => {
              handleHeroMouseLeave();
              setHeroPackPaused(false);
            }}
            className="lg:col-span-5 relative flex items-center justify-center perspective-[1000px]"
          >
            <motion.div
              style={{ rotateX, rotateY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg flex flex-col items-center"
            >
              {/* Floating Heritage Stamp */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:flex absolute -top-2 right-6 z-30 w-20 h-20 rounded-full bg-[#B81D24] text-white border-2 border-dashed border-[#DFC08A] items-center justify-center text-center p-2 shadow-xl pointer-events-none"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider leading-tight">
                  0% Maida · Pure Chakki
                </span>
              </motion.div>

              {/* 3-Pack Layered Depth Podium: Left Companion + Center Spotlight + Right Companion */}
              <div className="relative h-[340px] sm:h-[380px] w-full flex items-center justify-center">
                {[
                  { idx: prevHeroPackIdx, pos: -1 },
                  { idx: heroPackIdx, pos: 0 },
                  { idx: nextHeroPackIdx, pos: 1 },
                ].map(({ idx, pos }) => {
                  const pack = HERO_FEATURED_PACKS[idx];
                  const isCenter = pos === 0;
                  return (
                    <motion.button
                      key={pack.id}
                      type="button"
                      onClick={() => setHeroPackIdx(idx)}
                      aria-label={`Spotlight ${pack.name}`}
                      initial={false}
                      animate={{
                        x: pos === -1 ? -115 : pos === 1 ? 115 : 0,
                        y: isCenter ? -6 : 16,
                        scale: isCenter ? 1 : 0.72,
                        rotate: pos === -1 ? -8 : pos === 1 ? 8 : 0,
                        opacity: isCenter ? 1 : 0.88,
                        zIndex: isCenter ? 20 : 10,
                      }}
                      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                      whileHover={{ scale: isCenter ? 1.03 : 0.78 }}
                      className="absolute flex items-center justify-center cursor-pointer focus:outline-none"
                    >
                      <motion.img
                        src={pack.image}
                        alt={pack.name}
                        decoding="async"
                        fetchPriority={isCenter ? 'high' : 'low'}
                        animate={isCenter ? { y: [0, -8, 0] } : { y: 0 }}
                        transition={
                          isCenter
                            ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                            : { duration: 0.3 }
                        }
                        className={`${
                          isCenter
                            ? 'w-60 sm:w-72 drop-shadow-[0_28px_42px_rgba(0,0,0,0.65)]'
                            : 'w-44 sm:w-52 drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)] brightness-95 hover:brightness-105'
                        } h-auto max-h-[330px] object-contain select-none`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* Compact Frosted Glass Price + Quick Bag Pill for Focused Pack */}
              <div className="relative z-30 -mt-1 flex items-center gap-3.5 bg-[#0B291B]/85 backdrop-blur-md rounded-full pl-5 pr-2.5 py-2 border border-[#DFC08A]/55 shadow-2xl">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#DFC08A] truncate">
                    {activeHeroPack.label}
                  </p>
                  <p className="font-serif text-sm font-bold text-white truncate">
                    {activeHeroPack.name}
                  </p>
                </div>

                <Link
                  to={`/products/${activeHeroPack.slug}`}
                  className="px-3.5 py-2 rounded-full bg-[#C9A46B] hover:bg-[#DFC08A] text-[#0B291B] text-xs font-bold whitespace-nowrap transition-colors"
                >
                  {activeHeroPack.price}
                </Link>

                <button
                  type="button"
                  onClick={() => addToCart(matchedCatalogProduct, 1)}
                  title={`Add ${activeHeroPack.name} to cart`}
                  aria-label={`Add ${activeHeroPack.name} to cart`}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#DFC08A] text-white hover:text-[#0B291B] border border-[#DFC08A]/40 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>

              {/* Multi-Product Thumbnail Selector Bar */}
              <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-1.5 bg-[#0B291B]/75 backdrop-blur-md px-2.5 py-1.5 rounded-2xl sm:rounded-full border border-white/15 w-max max-w-full">
                {HERO_FEATURED_PACKS.map((pack, idx) => {
                  const active = idx === heroPackIdx;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setHeroPackIdx(idx)}
                      title={`${pack.name} · ${pack.price}`}
                      className={`group shrink-0 flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#DFC08A] text-[#0B291B] font-bold shadow-sm'
                          : 'bg-white/10 text-white/85 hover:bg-white/20'
                      }`}
                    >
                      <img
                        src={pack.image}
                        alt={pack.name}
                        loading="lazy"
                        decoding="async"
                        className="w-4 h-4 object-contain rounded-sm shrink-0"
                      />
                      <span className="text-[11px] hidden sm:inline whitespace-nowrap">
                        {pack.name.split('·')[0].trim().split(' ').slice(0, 2).join(' ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HERITAGE MARQUEE TICKER */}
      <div className="bg-[#C9A46B] text-[#0B291B] py-2.5 overflow-hidden border-b border-[#0B291B]/15">
        <div className="animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 mx-6 text-xs font-bold uppercase tracking-widest whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B291B]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* QUALITY PILLARS STRIP */}
      <section className="bg-[#0B291B] text-[#FAF7F0] py-8 border-b border-[#C9A46B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Wheat, title: 'Traditional Stone Grinded', sub: 'Fine & Coarse varieties' },
            { icon: Factory, title: 'Fully Automated Plant', sub: 'Zero human touch hygiene' },
            { icon: ShieldCheck, title: '0% Maida Guarantee', sub: '100% pure whole grain' },
            { icon: Leaf, title: 'Australian Grown', sub: 'Freshly milled in Bayswater' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#006B38] border border-[#C9A46B]/40 flex items-center justify-center text-[#DFC08A] shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FAF7F0]/70">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROTATING STONE-CHAKKI HERITAGE DIAL PANTRY SECTION (LAZY-MOUNTED ON SCROLL) */}
      <DeferredViewportSection minHeight={620}>
        <PantryCategoryConcepts />
      </DeferredViewportSection>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#006B38]">
                Freshly Packed Pantry Staples
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B291B] mt-2">
                Pure, Wholesome & Ready for Your Kitchen
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#006B38] hover:text-[#0B291B] transition-colors shrink-0"
            >
              View All 25 Products <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.06}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-STAGE MILLING & HERITAGE SHOWCASE (LAZY-MOUNTED ON SCROLL) */}
      <DeferredViewportSection minHeight={640}>
        <MillingShowcase />
      </DeferredViewportSection>

      {/* INTERACTIVE FLOUR & MILLING GUIDE */}
      <section className="py-18 bg-white border-b border-[#C9A46B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#006B38]">
              Interactive Pantry Guide
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B291B] mt-2">
              Choose the Right Grind for Every Dish
            </h2>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {flourGuide.map((item, idx) => (
              <button
                key={item.name}
                onClick={() => setActiveFlourIdx(idx)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  activeFlourIdx === idx
                    ? 'text-white'
                    : 'bg-[#FAF7F0] text-[#1B241E] border border-[#C9A46B]/40 hover:border-[#006B38]'
                }`}
              >
                {activeFlourIdx === idx && (
                  <motion.span
                    layoutId="flour-guide-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#006B38] shadow-md"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </button>
            ))}
          </div>

          <motion.div
            key={activeFlour.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto rounded-3xl bg-[#FAF7F0] border-2 border-[#C9A46B]/45 p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-md"
          >
            <div className="md:col-span-4 flex items-center justify-center bg-white rounded-2xl border border-[#C9A46B]/30 p-6">
              <img
                src={activeFlour.image}
                alt={activeFlour.name}
                loading="lazy"
                decoding="async"
                className="h-48 w-auto object-contain drop-shadow-md"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#006B38]/10 text-[#006B38] text-xs font-bold uppercase">
                {activeFlour.grind}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B291B]">
                {activeFlour.name}
              </h3>
              <p className="text-sm text-[#525E55] leading-relaxed">
                {activeFlour.note}
              </p>

              {/* Animated Texture & Fibre Meters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#0B291B] mb-1">
                    <span>Roti / Batter Texture</span>
                    <span className="text-[#006B38]">{activeFlour.softness}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white border border-[#C9A46B]/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activeFlour.softness}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full bg-[#006B38] rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#0B291B] mb-1">
                    <span>Whole-Grain Fibre</span>
                    <span className="text-[#006B38]">{activeFlour.fibre}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white border border-[#C9A46B]/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activeFlour.fibre}%` }}
                      transition={{ duration: 0.6, delay: 0.08 }}
                      className="h-full bg-[#C9A46B] rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-1 space-y-1 text-xs sm:text-sm">
                <p>
                  <strong className="text-[#0B291B]">Best For:</strong>{' '}
                  <span className="text-[#525E55]">{activeFlour.bestFor}</span>
                </p>
                <p>
                  <strong className="text-[#0B291B]">Nutrition & Craft:</strong>{' '}
                  <span className="text-[#006B38] font-semibold">
                    {activeFlour.nutrition}
                  </span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    const matched = PRODUCTS.find((p) => p.slug === activeFlour.slug);
                    if (matched) addToCart(matched, 1);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#006B38] hover:bg-[#00572D] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                </button>
                <Link
                  to={`/products/${activeFlour.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#C9A46B] text-[#0B291B] hover:bg-[#F3EDE0] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STONE-MILLED VS ROLLER-MILLED COMPARISON */}
      <section className="py-20 bg-[#F3EDE0]/60 border-b border-[#C9A46B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#006B38]">
              The Purity Difference
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B291B] mt-2">
              Why Aus Pure Stone-Milled Chakki Wins Every Kitchen
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
            <FadeIn>
              <div className="h-full p-8 rounded-3xl bg-[#0B291B] text-[#FAF7F0] border-2 border-[#C9A46B] shadow-xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#C9A46B] text-[#0B291B] text-xs font-bold uppercase">
                    Aus Pure Standard
                  </span>
                  <Wheat className="w-6 h-6 text-[#DFC08A]" />
                </div>
                <h3 className="font-serif text-2xl font-bold">
                  Traditional Stone-Milled Chakki
                </h3>
                <ul className="space-y-3 text-sm text-[#FAF7F0]/90">
                  {[
                    'Cool slow-grinding retains natural wheat germ & oils',
                    '0% Maida — full dietary bran & natural fibre intact',
                    'Rotis puff evenly & stay soft for 8+ hours',
                    'Zero human touch automated packing in Bayswater VIC',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#DFC08A] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="h-full p-8 rounded-3xl bg-white text-[#525E55] border border-[#C9A46B]/35 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#F3EDE0] text-[#525E55] text-xs font-bold uppercase">
                    Commercial Standard
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0B291B]">
                  High-Speed Steel Roller Mills
                </h3>
                <ul className="space-y-3 text-sm">
                  {[
                    'High-heat steel rollers scorch delicate grain nutrients',
                    'Often stripped of natural bran and blended with maida',
                    'Rotis turn stiff & chewy within a couple of hours',
                    'Long sea-freight storage reduces natural wheat aroma',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-[#B81D24]/70 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#006B38]">
              Customer Feedback
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B291B] mt-2">
              Loved by Families Across Melbourne & Sydney
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <FadeIn key={t.name} delay={idx * 0.08}>
                <div className="h-full p-7 rounded-3xl bg-white border border-[#C9A46B]/30 shadow-xs hover:shadow-lg hover:border-[#006B38]/40 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-8 h-8 text-[#C9A46B]" />
                      <div className="flex items-center gap-0.5 text-[#C9A46B]">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#1B241E] leading-relaxed italic">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F3EDE0] flex items-center justify-between">
                    <div>
                      <p className="font-serif font-bold text-[#0B291B]">{t.name}</p>
                      <p className="text-xs text-[#006B38] font-medium">{t.location}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#006B38]/10 text-[#006B38] text-[10px] font-bold uppercase">
                      Verified Buyer
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHOLESALE & EXPORT CTA */}
      <section className="py-16 bg-[#006B38] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#DFC08A]">
              <Sparkles className="w-3.5 h-3.5" /> Retail, Wholesale & Export
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Stock Aus Pure Foods in Your Supermarket or Kitchen
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              With {BRAND_INFO.capacity} production in Bayswater VIC, we supply retail grocers, restaurants, and international export partners.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-7 py-4 rounded-full bg-[#C9A46B] hover:bg-[#DFC08A] text-[#0B291B] font-bold text-sm transition-colors shadow-lg"
            >
              Request Wholesale Quote
            </Link>
            <a
              href={`https://api.whatsapp.com/send?phone=${BRAND_INFO.whatsappNumber}&text=Hello%20Aus%20Pure%20Foods%2C%20I%27d%20like%20to%20enquire%20about%20wholesale%20pricing.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Trade Desk
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
