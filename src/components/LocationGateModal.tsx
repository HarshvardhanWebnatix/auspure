import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface LocationGateModalProps {
  open: boolean;
  onComplete: () => void;
}

const CITIES = [
  {
    region: 'Melbourne' as const,
    state: 'Victoria',
  },
  {
    region: 'Sydney' as const,
    state: 'New South Wales',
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
    pushToast(`Location set to ${chosen}`);
    setTimeout(() => {
      onComplete();
    }, 260);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="main-location-gate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9500] bg-[#071B11]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.97,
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
              y: -14,
              scale: 0.98,
              transition: { duration: 0.2, ease: 'easeIn' },
            }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-3xl bg-[#FAF7F0] border border-[#DFC08A] shadow-2xl overflow-hidden"
          >
            {/* Minimal Heritage Header */}
            <div className="bg-[#0B291B] text-white px-6 py-5 border-b border-[#C9A46B]/40 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/brand/logo.png"
                  alt="Aus Pure Foods"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
                  Select Your Location
                </h2>
                <p className="text-xs text-[#DFC08A] mt-0.5">
                  Where would you like delivery?
                </p>
              </div>
            </div>

            {/* Clean Low-Data City Selector */}
            <div className="p-6 space-y-3">
              {CITIES.map((city, idx) => {
                const isFocused = hovered === city.region;
                const isConfirmed = confirming === city.region;

                return (
                  <motion.button
                    key={city.region}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.08 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHovered(city.region)}
                    onFocus={() => setHovered(city.region)}
                    onClick={() => handleSelect(city.region)}
                    className="relative group w-full text-left rounded-2xl px-5 py-4 border border-[#C9A46B]/45 bg-white overflow-hidden cursor-pointer focus:outline-none"
                  >
                    {isFocused && (
                      <motion.div
                        layoutId="mainLocationActiveBg"
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        className="absolute inset-0 bg-[#0B291B]"
                      />
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                            isFocused
                              ? 'bg-[#006B38] text-[#DFC08A]'
                              : 'bg-[#F3EDE0] text-[#006B38]'
                          }`}
                        >
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <span
                            className={`block font-serif text-lg font-bold transition-colors ${
                              isFocused ? 'text-white' : 'text-[#0B291B]'
                            }`}
                          >
                            {city.region}
                          </span>
                          <span
                            className={`block text-xs transition-colors ${
                              isFocused ? 'text-[#DFC08A]' : 'text-[#525E55]'
                            }`}
                          >
                            {city.state}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isConfirmed ? (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                            className="text-[#DFC08A]"
                          >
                            <CheckCircle2 className="w-5 h-5" />
                          </motion.span>
                        ) : (
                          <ArrowRight
                            className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                              isFocused ? 'text-[#DFC08A]' : 'text-[#0B291B]'
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
