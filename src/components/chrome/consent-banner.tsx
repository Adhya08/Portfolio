"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function ConsentBanner() {
  const [showBanner, setShowBanner] = React.useState(false);

  React.useEffect(() => {
    try {
      const consent = localStorage.getItem("portfolio_analytics_consent");
      if (consent === null) {
        const timer = setTimeout(() => setShowBanner(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const handleChoice = (allow: boolean) => {
    try {
      localStorage.setItem("portfolio_analytics_consent", allow ? "allowed" : "denied");
    } catch {
      // Storage unavailable
    }
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          aria-label="Storage and privacy preference banner"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl"
        >
          <div className="bg-[#18131C]/95 backdrop-blur-md border border-[#342A38] rounded-full py-2.5 px-4 sm:px-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <p className="text-[#F4EFE6] text-center sm:text-left leading-tight">
              This site uses local storage for UI preferences only—no tracking cookies.{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-2 text-[#D4B57A] hover:text-[#F4EFE6] transition-colors"
              >
                Privacy details
              </Link>
            </p>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => handleChoice(false)}
                className="px-3.5 py-1.5 rounded-full bg-[#211A27] hover:bg-[#342A38] text-[#F4EFE6] font-medium text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B57A]/60"
              >
                Decline
              </button>
              <button
                onClick={() => handleChoice(true)}
                className="px-4 py-1.5 rounded-full bg-[#D4B57A] hover:bg-[#DFC593] text-[#0E0B10] font-semibold text-xs shadow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B57A]/60"
              >
                Acknowledge
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
