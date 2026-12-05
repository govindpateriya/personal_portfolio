import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { onToast } from '../lib/actions';

export const Toaster = () => {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const unsubscribe = onToast((text) => {
      setToast({ text, id: Date.now() });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2200);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[110] flex justify-center px-4 pb-[env(safe-area-inset-bottom)]"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2 rounded-full border border-line bg-elevated px-4 py-2.5 text-sm text-foreground shadow-lg shadow-black/10"
          >
            <Check size={16} className="text-accent-ink" aria-hidden="true" />
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
