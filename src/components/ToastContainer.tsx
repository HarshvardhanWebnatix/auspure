import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#0B291B] text-[#FAF7F0] border border-[#C9A46B]/50 shadow-2xl"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-[#DFC08A] shrink-0" />
              <span className="text-xs sm:text-sm font-medium truncate">
                {t.text}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {t.actionLabel && t.actionTo && (
                <Link
                  to={t.actionTo}
                  onClick={() => dismissToast(t.id)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C9A46B] text-[#0B291B] text-xs font-bold hover:bg-[#DFC08A] transition-colors"
                >
                  {t.actionLabel}
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
              <button
                onClick={() => dismissToast(t.id)}
                className="text-[#FAF7F0]/60 hover:text-white cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
