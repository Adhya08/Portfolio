"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { DoorData } from "@/data/doors-data";
import { Sparkles } from "lucide-react";

interface ArchedDoorProps {
  door: DoorData;
  isOpen: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}

export function ArchedDoor({
  door,
  isOpen,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: ArchedDoorProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link
      href={door.href}
      aria-label={`Enter ${door.title} domain`}
      onClick={onSelect}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      className={`group relative block w-[210px] sm:w-[230px] md:w-[250px] h-[390px] sm:h-[430px] md:h-[460px] flex-shrink-0 cursor-pointer select-none transition-all duration-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D4B57A] rounded-t-[125px] ${
        isDimmed ? "opacity-25 scale-[0.98]" : "opacity-100 scale-100"
      }`}
      style={{ perspective: 1200 }}
    >
      {/* Outer Door Frame */}
      <div className="absolute inset-0 rounded-t-[125px] bg-[#0E0B10] border-[10px] sm:border-[12px] border-[#342A38] shadow-[inset_0_10px_30px_rgba(0,0,0,0.9),0_20px_40px_rgba(0,0,0,0.75)] flex overflow-hidden group-hover:border-[#D4B57A]/50 transition-colors">
        {/* Interior Void & Portal */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0E0B10] via-[#18131C] to-[#0E0B10] flex flex-col items-center justify-center p-4 overflow-hidden"
          style={{
            boxShadow: isOpen
              ? `inset 0 0 60px ${door.glowColor}, 0 0 40px ${door.glowColor}`
              : "none",
          }}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-b from-[#D4B57A]/10 via-transparent to-transparent transition-opacity duration-500 ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`absolute inset-4 rounded-t-[100px] border transition-all duration-700 pointer-events-none ${
              isOpen ? "opacity-60 scale-95" : "opacity-0 scale-75"
            }`}
            style={{ borderColor: door.glowColor }}
          />

          <div
            className={`relative z-10 flex flex-col items-center justify-center transition-all duration-500 ${
              isOpen
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-4 scale-90"
            }`}
          >
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-2xl border border-[#D4B57A]/30 transition-transform duration-300 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle, ${door.glowColor} 0%, rgba(14,11,16,0.95) 70%)`,
              }}
            >
              <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-[#D4B57A] animate-pulse" />
            </div>
          </div>
        </div>

        {/* 3D Swinging Door Leaf */}
        <motion.div
          animate={
            isOpen && !shouldReduceMotion
              ? { rotateY: -65, x: 8 }
              : { rotateY: 0, x: 0 }
          }
          transition={{
            type: "spring",
            stiffness: 140,
            damping: 18,
            mass: 1.2,
          }}
          style={{
            transformOrigin: "left center",
            backgroundColor: door.baseColor,
          }}
          className="relative w-full h-full rounded-t-[115px] border-r-2 border-[#D4B57A]/20 shadow-[inset_0_0_20px_rgba(0,0,0,0.6),5px_0_15px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col items-center justify-between py-6"
        >
          {/* Fluted Vertical Grooves */}
          <div className="absolute inset-0 flex justify-evenly pointer-events-none opacity-25">
            {[...Array(14)].map((_, i) => (
              <div
                key={i}
                className="w-[1.5px] h-full bg-gradient-to-b from-black via-black/80 to-transparent shadow-[1px_0_0_rgba(212,181,122,0.08)]"
              />
            ))}
          </div>

          {/* Arched Panel Inset Border */}
          <div className="absolute inset-3 rounded-t-[100px] border border-[#D4B57A]/20 pointer-events-none shadow-[inset_0_0_15px_rgba(0,0,0,0.4)]" />

          {/* Champagne Brass Nameplate */}
          <div className="relative z-10 mt-14 sm:mt-16 px-4 py-2 rounded-sm bg-gradient-to-b from-[#E5CAA0] via-[#D4B57A] to-[#8C6D3B] border border-[#F4EFE6]/70 shadow-[0_4px_10px_rgba(0,0,0,0.6)] flex items-center justify-center min-w-[130px] sm:min-w-[145px]">
            <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-[#3E2C12] border border-[#F4EFE6]/50" />
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#3E2C12] border border-[#F4EFE6]/50" />
            <div className="absolute bottom-1 left-1 w-1.5 h-1.5 rounded-full bg-[#3E2C12] border border-[#F4EFE6]/50" />
            <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-[#3E2C12] border border-[#F4EFE6]/50" />

            <span className="font-mono font-black text-[11px] sm:text-xs tracking-wider text-[#0E0B10] uppercase">
              {door.brassTitle}
            </span>
          </div>

          {/* Champagne Brass Lever Handle */}
          <div className="relative z-10 self-end mr-4 sm:mr-5 mb-16 sm:mb-20 flex flex-col items-center">
            <div className="w-5 h-10 rounded-sm bg-gradient-to-b from-[#E5CAA0] via-[#D4B57A] to-[#8C6D3B] border border-[#F4EFE6]/60 shadow-md flex flex-col items-center justify-between p-1">
              <div className="w-7 h-2 rounded-full bg-gradient-to-r from-[#F4EFE6] via-[#D4B57A] to-[#8C6D3B] -ml-5 shadow-sm transform -rotate-3" />
              <div className="w-1.5 h-2.5 rounded-full bg-[#0E0B10]/85 mb-1" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Door Base Shadow */}
      <div className="absolute -bottom-2 inset-x-2 h-4 bg-black/80 blur-md rounded-full pointer-events-none" />
    </Link>
  );
}
