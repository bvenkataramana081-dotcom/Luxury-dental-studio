/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface PreloaderProps {
  onLoaded?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onLoaded }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            if (onLoaded) onLoaded();
          }, 500);
          return 100;
        }
        return prev + 15;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#0c1017] flex flex-col items-center justify-center text-white px-6"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0c1017] via-[#121924] to-[#0c1017] opacity-80" />

          <div className="relative z-10 flex flex-col items-center max-w-md w-full text-center">
            {/* Brand Logo / Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-16 h-16 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/40 flex items-center justify-center mb-6 text-[#c5a059] shadow-2xl"
            >
              <Sparkles className="w-8 h-8 animate-pulse" />
            </motion.div>

            {/* Brand Title */}
            <motion.h2
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-serif tracking-[0.2em] text-white mb-2"
            >
              AETHER <span className="font-light text-[#c5a059]">DENTAL</span>
            </motion.h2>

            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-12 font-medium"
            >
              Haute Dentistry & Atelier
            </motion.p>

            {/* Progress Bar */}
            <div className="w-full bg-white/10 h-0.5 rounded-full overflow-hidden mb-4 relative">
              <motion.div
                className="absolute top-0 left-0 bottom-0 bg-[#c5a059]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            <div className="flex items-center justify-between w-full text-[10px] uppercase tracking-widest text-slate-500 font-mono">
              <span>Preparing Experience</span>
              <span className="text-[#c5a059]">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
