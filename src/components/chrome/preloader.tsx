"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Preloader() {
  const [progress, setProgress] = React.useState(0);
  const [isReady, setIsReady] = React.useState(false);
  const [isEntered, setIsEntered] = React.useState(false);
  const [hasVisited, setHasVisited] = React.useState(true);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const visited = sessionStorage.getItem("portfolio_has_entered");
    if (visited || shouldReduceMotion) {
      setHasVisited(true);
      setIsEntered(true);
      return;
    }

    setHasVisited(false);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        const step = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + step, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleEnter = () => {
    try {
      sessionStorage.setItem("portfolio_has_entered", "true");
    } catch {
      // Ignore storage errors
    }
    setIsEntered(true);
  };

  if (hasVisited && isEntered) {
    return null;
  }

  return (
    <AnimatePresence>
      {!isEntered && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] bg-[#0E0B10] flex flex-col justify-between p-8 sm:p-12 text-[#F4EFE6] select-none border-b border-[#342A38]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-[#B4A9B3]">
            <span>{PROFILE.name} · Portfolio</span>
            <span>B.Tech CSE (2025–2029)</span>
          </div>

          {/* Center Stage: Percentage Counter & Enter Gate */}
          <div className="flex flex-col items-center justify-center my-auto">
            <div className="font-serif text-7xl sm:text-9xl font-bold tracking-tight text-[#F4EFE6]">
              {String(progress).padStart(2, "0")}
              <span className="text-3xl sm:text-5xl text-[#D4B57A] font-normal ml-2">
                %
              </span>
            </div>

            <div className="h-16 mt-8 flex items-center justify-center">
              {isReady ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleEnter}
                  autoFocus
                  className="px-6 py-3 rounded-full bg-[#D4B57A] text-[#0E0B10] font-semibold text-sm flex items-center gap-2 shadow-champagne-glow hover:bg-[#DFC593] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D4B57A]/40"
                >
                  <span>Click to enter</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              ) : (
                <div className="text-xs font-mono text-[#B4A9B3] uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4B57A] animate-ping" />
                  <span>Loading experience...</span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-[#B4A9B3]">
            <span>{PROFILE.college}</span>
            <span>AI/ML · Web Apps · Cybersecurity</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
