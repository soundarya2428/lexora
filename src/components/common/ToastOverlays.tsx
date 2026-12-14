import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Sparkles, X } from 'lucide-react';
import { useLexora } from '../../context/LexoraContext';
import { Button } from './Button';

export const ToastOverlays: React.FC = () => {
  const { xpToast, dismissXpToast, unlockedBanner, dismissUnlockedBanner } = useLexora();

  return (
    <>
      {/* XP Earned Floating Toast */}
      <AnimatePresence>
        {xpToast && (
          <motion.div
            key={xpToast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex items-center gap-3 bg-card border border-[#58CC02]/40 rounded-2xl px-4 py-3 shadow-lg"
            role="status"
            aria-live="polite"
          >
            <div className="w-9 h-9 rounded-xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#46A302] dark:text-[#58CC02]">
                +{xpToast.amount} XP
              </div>
              <div className="text-xs text-muted font-medium">{xpToast.label}</div>
            </div>
            <button
              type="button"
              onClick={dismissXpToast}
              className="ml-2 p-1 rounded-lg text-muted hover:text-main hover:bg-elevated transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement Unlock Celebration Modal */}
      <AnimatePresence>
        {unlockedBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-unlock-title"
          >
            <motion.div
              initial={{ scale: 0.9, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 16 }}
              className="bg-card border border-theme rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#58CC02] text-white mx-auto flex items-center justify-center mb-4 shadow-md">
                <Award className="w-9 h-9" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-soft-green text-[#46A302] dark:text-[#D7F5B5] text-xs font-bold uppercase tracking-wider mb-3">
                Achievement Unlocked
              </span>
              <h3
                id="achievement-unlock-title"
                className="text-xl font-display font-extrabold text-main"
              >
                {unlockedBanner.title}
              </h3>
              <p className="text-sm text-muted mt-2">{unlockedBanner.description}</p>
              <div className="mt-4 py-2 px-4 rounded-xl bg-elevated inline-flex items-center gap-1.5 text-sm font-bold text-[#46A302] dark:text-[#58CC02]">
                <Sparkles className="w-4 h-4" />+{unlockedBanner.xpReward} Bonus XP
              </div>
              <div className="mt-6">
                <Button fullWidth onClick={dismissUnlockedBanner}>
                  Awesome, Keep Going!
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
