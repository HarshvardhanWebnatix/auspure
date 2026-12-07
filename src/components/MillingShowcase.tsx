import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Wheat } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

const CHAPTERS = [
  {
    step: '01',
    tag: 'Australian Harvest',
    title: 'Single-Origin Grain Selection',
    desc: 'We partner directly with trusted Australian farms to source plump, high-protein wheat, pure chana dal, and ancient millets—never stale imports.',
    image: '/images/products/wheat-grain-25kg.png',
    caption: 'Cleaned Australian Whole Wheat · 25kg',
    badge: '100% Australian Grown',
  },
  {
    step: '02',
    tag: 'Purity & Grading',
    title: 'Triple-Pass Automated Cleaning',
    desc: 'Before touching a single millstone, every batch passes through de-stoners, aspirators, magnetic separators, and gravity graders.',
    image: '/images/products/besan-1kg.png',
    caption: '100% Pure Chana Dal Besan · Zero Fillers',
    badge: 'No Synthetic Chemicals',
  },
  {
    step: '03',
    tag: 'Traditional Craft',
    title: 'Cool Slow Stone-Milling',
    desc: 'Unlike high-speed steel rollers that scorch nutrients, our stone chakki grinds slowly at low temperatures to preserve natural bran, wheat germ, and aroma.',
    image: '/images/products/fine-chakki-atta.jpeg',
    caption: 'Fine Chakki Atta · 0% Maida',
    badge: 'Fine & Coarse Grinds',
  },
  {
    step: '04',
    tag: 'Bayswater Facility',
    title: 'Zero-Touch Hygienic Packing',
    desc: 'Our automated Melbourne line seals every pack with zero human touch—producing 450+ tons monthly while locking in fresh-milled softness.',
    image: '/images/products/chakki-atta-10kg.png',
    caption: 'Signature Chakki Atta · 10kg Family Pack',
    badge: '450+ Tons / Month',
  },
];

export const MillingShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CHAPTERS[activeIdx];

  return (
    <section className="relative py-24 bg-[#F3EDE0] text-[#0B291B] border-y border-[#C9A46B]/40 overflow-hidden">
      {/* Subtle warm botanical accent */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#006B38]/6 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#C9A46B]/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Editorial Header */}
        <FadeIn className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#C9A46B]/35">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#006B38]">
              <Wheat className="w-4 h-4" /> Nurturing Nature, Delivering Purity
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-[1.1] text-[#0B291B]">
              Indian Milling Craft Meets{' '}
              <span className="italic text-[#006B38] font-semibold">
                Australia’s Finest
              </span>{' '}
              Harvest
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-sm text-[#525E55] leading-relaxed">
              Based in Bayswater, Melbourne,{' '}
              <strong className="text-[#0B291B]">Aus Pure Foods</strong> (Allied Group Pty Ltd) unites the 25+ year legacy of{' '}
              <strong className="text-[#0B291B]">Kissan Agro Foods Pvt Ltd</strong> with Australian grain standards.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006B38] hover:text-[#0B291B] transition-colors"
            >
              Meet Our Founders & Mill <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>

        {/* Interactive Magazine Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Chapter Accordion */}
          <div className="lg:col-span-6 space-y-3">
            {CHAPTERS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.step}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 sm:p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#006B38] shadow-lg'
                      : 'bg-[#FAF7F0]/75 border-[#C9A46B]/30 hover:bg-white hover:border-[#C9A46B]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-serif text-2xl font-bold leading-none mt-0.5 transition-colors ${
                        isActive ? 'text-[#006B38]' : 'text-[#C9A46B]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#006B38]">
                          {item.tag}
                        </span>
                        <span className="text-[11px] font-semibold text-[#525E55]">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#0B291B] mt-1">
                        {item.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28 }}
                            className="overflow-hidden"
                          >
                            <p className="text-sm text-[#525E55] mt-2.5 leading-relaxed">
                              {item.desc}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Tactile Framed Product & Craft Stage */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2.5rem] bg-[#0B291B] p-8 sm:p-10 text-[#FAF7F0] shadow-2xl border-2 border-[#C9A46B] overflow-hidden">
              {/* Soft warm radial glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#008B45]/25 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className="w-full flex items-center justify-between text-xs mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#006B38] text-[#DFC08A] font-bold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {current.badge}
                    </span>
                    <span className="font-serif text-lg font-bold text-[#C9A46B]">
                      {current.step} / 04
                    </span>
                  </div>

                  {/* Product Visual Frame */}
                  <div className="w-full aspect-[4/3] rounded-3xl bg-gradient-to-b from-[#FAF7F0] to-[#F3EDE0] p-6 flex items-center justify-center shadow-inner border border-[#C9A46B]/40">
                    <motion.img
                      src={current.image}
                      alt={current.caption}
                      loading="lazy"
                      decoding="async"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="max-h-56 sm:max-h-64 w-auto object-contain drop-shadow-xl"
                    />
                  </div>

                  <p className="font-serif text-lg font-semibold text-[#DFC08A] mt-6">
                    {current.caption}
                  </p>
                  <p className="text-xs text-[#FAF7F0]/75 mt-1 max-w-md">
                    Milled and sealed in our Bayswater, Melbourne facility for maximum freshness.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
