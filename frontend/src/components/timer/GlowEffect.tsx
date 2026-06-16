'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface GlowEffectProps {
  isActive: boolean;
}

export function GlowEffect({ isActive }: GlowEffectProps) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 pointer-events-none z-20"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 animate-glow"
            style={{
              boxShadow: 'inset 0 0 80px 20px rgba(255, 255, 255, 0.06), inset 0 0 200px 60px rgba(255, 255, 255, 0.03)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
