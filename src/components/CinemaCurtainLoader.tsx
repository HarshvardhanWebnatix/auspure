import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinemaCurtainLoaderProps {
  routeReady: boolean;
  onCurtainOpened?: () => void;
}

const CRITICAL_PRELOAD_ASSETS = [
  '/images/brand/logo.png',
  '/images/hero/hero-wheat-field.jpg',
  '/images/brand/hero-bag.png',
];

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export const CinemaCurtainLoader: React.FC<CinemaCurtainLoaderProps> = ({
  routeReady,
  onCurtainOpened,
}) => {
  const [progress, setProgress] = useState(8);
  const [stageCue, setStageCue] = useState('Initializing Stone Mill Stage...');
  const [assetsReady, setAssetsReady] = useState(false);
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const openedRef = useRef(false);

  const notifyOpened = () => {
    if (openedRef.current) return;
    openedRef.current = true;
    setIsDone(true);
    onCurtainOpened?.();
  };

  // Lock body scroll while the theatre curtain covers the stage
  useEffect(() => {
    if (isDone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isDone]);

  // Real readiness pipeline: DOM complete + Web Fonts + Critical Hero Images
  useEffect(() => {
    let cancelled = false;

    const loadEverything = async () => {
      let current = 15;
      const bump = (target: number, cue: string) => {
        if (cancelled) return;
        current = Math.max(current, target);
        setProgress(current);
        setStageCue(cue);
      };

      // Step 1: Wait for full window load / document.readyState === 'complete'
      if (document.readyState !== 'complete') {
        await new Promise<void>((resolve) => {
          const handler = () => resolve();
          window.addEventListener('load', handler, { once: true });
          setTimeout(resolve, 3500);
        });
      }
      bump(45, 'Warming Heritage Typography...');

      // Step 2: Wait for Google Fonts (Fraunces + Plus Jakarta Sans)
      if (document.fonts && document.fonts.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 2200)),
        ]);
      }
      bump(70, 'Preparing Australian Wheat & Packs...');

      // Step 3: Decode critical above-the-fold hero images so reveal has zero pop-in
      let completedImages = 0;
      await Promise.race([
        Promise.all(
          CRITICAL_PRELOAD_ASSETS.map((src) =>
            preloadImage(src).then(() => {
              completedImages += 1;
              const pct =
                70 + Math.round((completedImages / CRITICAL_PRELOAD_ASSETS.length) * 24);
              bump(pct, 'Inspecting Stone Chakki Purity...');
            })
          )
        ),
        new Promise((r) => setTimeout(r, 3200)),
      ]);

      if (!cancelled) {
        setAssetsReady(true);
      }
    };

    loadEverything();

    // Failsafe cap so slow connections never stall on curtain forever
    const hardFailsafe = setTimeout(() => {
      if (!cancelled) {
        setAssetsReady(true);
      }
    }, 4500);

    return () => {
      cancelled = true;
      clearTimeout(hardFailsafe);
    };
  }, []);

  // Once both site assets & active lazy route chunk are ready, hit 100% and lift curtain bottom-to-top
  useEffect(() => {
    if (!assetsReady || !routeReady || isLifting || isDone) return;

    setProgress(100);
    setStageCue('Curtain Rising · Welcome to Aus Pure Foods');

    const liftTimer = setTimeout(() => {
      setIsLifting(true);
      document.body.style.overflow = '';
    }, 320);

    return () => clearTimeout(liftTimer);
  }, [assetsReady, routeReady, isLifting, isDone]);

  useEffect(() => {
    if (isDone && !openedRef.current) {
      openedRef.current = true;
      onCurtainOpened?.();
    }
  }, [isDone, onCurtainOpened]);

  useEffect(() => {
    if (!isLifting) return;
    const t = setTimeout(() => {
      notifyOpened();
    }, 850);
    return () => clearTimeout(t);
  }, [isLifting]);

  if (isDone) return null;

  return (
    <AnimatePresence onExitComplete={notifyOpened}>
      {!isLifting && (
        <motion.div
          key="cinema-drama-curtain"
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{
            y: '-106%',
            transition: {
              duration: 0.98,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{
            backgroundColor: '#071B11',
            backgroundImage: `
              radial-gradient(circle at 50% 42%, rgba(201, 164, 107, 0.14) 0%, rgba(7, 27, 17, 0.25) 45%, rgba(4, 15, 9, 0.92) 100%),
              repeating-linear-gradient(
                90deg,
                rgba(18, 56, 36, 0.45) 0px,
                rgba(7, 27, 17, 0.85) 26px,
                rgba(24, 68, 45, 0.35) 52px,
                rgba(5, 19, 12, 0.92) 78px
              )
            `,
          }}
        >
          {/* Subtle Top Stage Valance Glow */}
          <div className="pointer-events-none absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/60 to-transparent" />

          {/* Corner Theatrical Hairline Frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-7 rounded-2xl border border-[#C9A46B]/20" />

          {/* Centered Theatrical Crest & Loader Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.26, ease: 'easeIn' } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full"
          >
            {/* Rotating Double Brass Mill Emblem + Brand Seal */}
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-7">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-[#DFC08A]/55"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2.5 rounded-full border border-[#C9A46B]/30 border-t-[#DFC08A]"
              />
              <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#FAF7F0]/95 p-3 shadow-[0_0_45px_rgba(223,192,138,0.28)] border-2 border-[#DFC08A] flex items-center justify-center">
                <img
                  src="/images/brand/logo.png"
                  alt="Aus Pure Foods"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.32em] text-[#DFC08A]/90">
              From Australian Soil · Bayswater Mill
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF7F0] mt-2.5 tracking-tight">
              Pure Grains. <span className="italic text-[#DFC08A] font-semibold">Milled Fresh.</span>
            </h1>

            {/* Progress Filament Bar + Live Counter */}
            <div className="w-full max-w-xs mt-7 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#FAF7F0]/75 truncate pr-3">{stageCue}</span>
                <span className="font-bold text-[#DFC08A] tabular-nums shrink-0">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>

              <div className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden border border-[#C9A46B]/25">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#C9A46B] via-[#F3D89D] to-[#DFC08A] shadow-[0_0_16px_rgba(223,192,138,0.8)]"
                />
              </div>
            </div>
          </motion.div>

          {/* Ornate Weighted Gold Bullion Theatre Hem Along Curtain Bottom */}
          <div className="pointer-events-none absolute bottom-0 inset-x-0">
            <div className="h-3 bg-gradient-to-r from-[#9E7840] via-[#F3D89D] to-[#9E7840] opacity-90" />
            <div className="h-2 bg-[#05120B] border-t border-[#DFC08A]/70 shadow-[0_18px_45px_rgba(0,0,0,0.85)]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
