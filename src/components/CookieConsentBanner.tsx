import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CookieConsentBannerProps {
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  visible,
  onAccept,
  onDecline,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,720px)] bg-neutral-950/95 border border-neutral-800 rounded-2xl px-5 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3.5 select-none"
        >
          <p className="text-[clamp(13px,1.5vmin,15px)] text-neutral-300 font-medium text-center sm:text-left leading-snug">
            Adept uses cookies to remember questions that have already appeared so they do not repeat.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="cookie-decline-button"
              onClick={onDecline}
              className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white font-bold text-[clamp(13px,1.5vmin,15px)] transition-colors cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              id="cookie-accept-button"
              onClick={onAccept}
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 active:scale-95 text-black font-extrabold text-[clamp(13px,1.5vmin,15px)] transition-all cursor-pointer"
            >
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
