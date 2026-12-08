import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Navigation, Sparkles, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface LocationGateModalProps {
  open: boolean;
  onComplete: () => void;
}

const LOCATION_OPTIONS = [
  {
    region: 'Melbourne' as const,
    state: 'Victoria (VIC)',
    badge: 'Bayswater Stone Mill HQ',
    title: 'Greater Melbourne',
    desc: 'Freshly stone-milled daily at 2/9 Jersey Rd, Bayswater. Fast metro & outer corridor delivery.',
    highlights: ['80+ VIC Suburbs', '48h Fresh Grind', 'Free Delivery $60+'],
    postcodes: '3153 · 3029 · 3806 · 3150 · 3030',
    icon: MapPin,
  },
  {
    region: 'Sydney' as const,
    state: 'New South Wales (NSW)',
    badge: 'Western Sydney Fresh Route',
    title: 'Greater Sydney',
    desc: 'Weekly scheduled bulk & retail dispatches serving Parramatta, Blacktown, Harris Park & surrounds.',
    highlights: ['10+ Western Hubs', 'Direct Mill Stock', 'Retail & Bulk Sacks'],
    postcodes: '2150 · 2148 · 2145 · 2160 · 2142',
    icon: Truck,
  },
];

export const LocationGateModal: React.FC<LocationGateModalProps> = ({
  open,
  onComplete,
}) => {
  const { region, setRegion, pushToast } = useStore();
  const [hovered, setHovered] = useState<'Melbourne' | 'Sydney'>(region);
  const [confirming, setConfirming] = useState<'Melbourne' | 'Sydney' | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleSelect = (chosen: 'Melbourne' | 'Sydney') => {
    if (confirming) return;
    setConfirming(chosen);
    setRegion(chosen);
    pushToast(
      chosen === 'Melbourne'
        ? 'Delivery location set to Melbourne, VIC'
        : 'Delivery location set to Sydney, NSW'
    );
    setTimeout(() => {
      onComplete();
    }, 340);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="main-location-gate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9500] bg-[#071B11]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 28,
              scale: 0.96,
              clipPath: 'inset(8% 0% 8% 0%)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
            }}
            exit={{
              opacity: 0,
              y: -20,
              scale: 0.97,
              transition: { duration: 0.25, ease: 'easeIn' },
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl rounded-[32px] bg-[#FAF7F0] border-2 border-[#DFC08A] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Top Deep Pine Theatrical Header */}
            <div className="relative bg-[#0B291B] text-[#FAF7F0] px-6 sm:px-9 py-6 border-b-2 border-[#C9A46B]/60 overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#006B38]/35 blur-3xl" />

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border border-dashed border-[#DFC08A]/75"
                    />
                    <div className="w-11 h-11 rounded-full bg-white p-1.5 flex items-center justify-center shadow">
                      <img
                        src="/images/brand/logo.png"
                        alt="Aus Pure Foods"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#DFC08A]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DFC08A] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DFC08A]" />
                      </span>
                      Choose Your Region
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-0.5">
                      Where Are We Delivering Today?
                    </h2>
                  </div>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-[#DFC08A]/35 text-[11px] font-semibold text-[#DFC08A] shrink-0">
                  <Navigation className="w-3.5 h-3.5" />
                  Mill-Direct Coverage
                </span>
              </div>
            </div>

            {/* 2 Interactive Animated City Choice Cards */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {LOCATION_OPTIONS.map((loc, idx) => {
                  const isFocused = hovered === loc.region;
                  const isConfirmed = confirming === loc.region;
                  const Icon = loc.icon;

                  return (
                    <motion.button
                      key={loc.region}
                      type="button"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.1 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHovered(loc.region)}
                      onFocus={() => setHovered(loc.region)}
                      onClick={() => handleSelect(loc.region)}
                      className="relative group text-left rounded-[26px] p-6 border border-[#C9A46B]/45 bg-white overflow-hidden transition-shadow hover:shadow-xl cursor-pointer focus:outline-none"
                    >
                      {/* Gliding Shared-Layout Botanical Highlight */}
                      {isFocused && (
                        <motion.div
                          layoutId="mainLocationActiveBg"
                          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                          className="absolute inset-0 bg-[#0B291B]"
                        />
                      )}

                      <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-colors ${
                                isFocused
                                  ? 'bg-[#006B38] border-[#DFC08A]/50 text-[#DFC08A]'
                                  : 'bg-[#F3EDE0] border-[#C9A46B]/40 text-[#006B38]'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <span
                                className={`block text-[10px] font-mono font-bold uppercase tracking-widest ${
                                  isFocused ? 'text-[#DFC08A]' : 'text-[#006B38]'
                                }`}
                              >
                                {loc.state}
                              </span>
                              <h3
                                className={`font-serif text-xl sm:text-2xl font-bold ${
                                  isFocused ? 'text-white' : 'text-[#0B291B]'
                                }`}
                              >
                                {loc.title}
                              </h3>
                            </div>
                          </div>

                          {isConfirmed && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                              className="text-[#DFC08A]"
                            >
                              <CheckCircle2 className="w-6 h-6" />
                            </motion.span>
                          )}
                        </div>

                        <p
                          className={`text-xs leading-relaxed ${
                            isFocused ? 'text-[#FAF7F0]/85' : 'text-[#525E55]'
                          }`}
                        >
                          {loc.desc}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {loc.highlights.map((h) => (
                            <span
                              key={h}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                isFocused
                                  ? 'bg-white/12 text-[#DFC08A] border border-[#DFC08A]/30'
                                  : 'bg-[#FAF7F0] text-[#0B291B] border border-[#C9A46B]/40'
                              }`}
                            >
                              {h}
                            </span>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-current/15 flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[10px] truncate ${
                              isFocused ? 'text-[#FAF7F0]/70' : 'text-[#525E55]'
                            }`}
                          >
                            {loc.postcodes}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors shrink-0 ${
                              isFocused
                                ? 'bg-[#C9A46B] text-[#0B291B]'
                                : 'bg-[#0B291B] text-[#DFC08A]'
                            }`}
                          >
                            <span>Select {loc.region}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525E55] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#006B38]" />
                  Switch anytime between Melbourne & Sydney in the top bar
                </span>
                <button
                  type="button"
                  onClick={() => handleSelect(region)}
                  className="font-bold text-[#006B38] hover:underline cursor-pointer"
                >
                  Continue with {region} →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
