"use client";

import * as React from "react";
import Image from "next/image";
import { PROFILE } from "@/data/profile";

export function InteractivePortrait() {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);
  const [lensPos, setLensPos] = React.useState({ x: 0, y: 0 });

  const updatePosition = (clientX: number, clientY: number) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setLensPos({ x, y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePosition(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      updatePosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleToggleReveal = () => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    setLensPos({ x: rect.width / 2, y: rect.height / 2 });
    setIsHovered((prev) => !prev);
  };

  const lensRadius = 110;

  return (
    <div className="relative flex flex-col items-center justify-end">
      <div
        ref={wrapperRef}
        role="img"
        tabIndex={0}
        aria-label={`${PROFILE.name} portrait. Hover, tap, or press Enter to toggle color lens.`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggleReveal();
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={(e) => {
          setIsHovered(true);
          if (e.touches.length > 0) {
            updatePosition(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={() => setIsHovered(false)}
        onTouchMove={handleTouchMove}
        className="relative inline-block overflow-hidden cursor-crosshair select-none rounded-3xl border border-[#342A38] bg-[#18131C] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B57A]"
      >
        {/* Subtle Champagne & Wine studio backdrop for cutout portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(212,181,122,0.14)_0%,rgba(122,46,77,0.18)_48%,rgba(14,11,16,0.45)_100%)]"
        />

        {/* Layer 1: Base Grayscale Portrait */}
        <div className="relative block w-[260px] sm:w-[300px] md:w-[330px] h-[440px] sm:h-[500px] md:h-[550px] pt-6 px-6">
          <Image
            src={PROFILE.portrait.grayscaleSrc}
            alt={`${PROFILE.name} - Grayscale Portrait`}
            width={273}
            height={1024}
            priority
            className="w-full h-full object-contain object-bottom pointer-events-none block"
          />
        </div>

        {/* Layer 2: Color Overlay - Locked 1:1 over Layer 1 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pt-6 px-6 pointer-events-none select-none transition-[clip-path] duration-75 ease-out"
          style={{
            clipPath: isHovered
              ? `circle(${lensRadius}px at ${lensPos.x}px ${lensPos.y}px)`
              : `circle(0px at 0 0)`,
            WebkitClipPath: isHovered
              ? `circle(${lensRadius}px at ${lensPos.x}px ${lensPos.y}px)`
              : `circle(0px at 0 0)`,
          }}
        >
          <Image
            src={PROFILE.portrait.colorSrc}
            alt={`${PROFILE.name} - Color Portrait`}
            width={273}
            height={1024}
            priority
            className="w-full h-full object-contain object-bottom pointer-events-none block"
          />
        </div>

        {/* Circular Champagne Lens Ring */}
        {isHovered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-[#D4B57A]/90 shadow-[0_0_24px_rgba(212,181,122,0.35)] transition-transform duration-75 ease-out"
            style={{
              width: lensRadius * 2,
              height: lensRadius * 2,
              left: lensPos.x - lensRadius,
              top: lensPos.y - lensRadius,
            }}
          >
            <div className="absolute inset-0 rounded-full bg-[#D4B57A]/[0.04]" />
          </div>
        )}
      </div>

      {PROFILE.portrait.isPlaceholder && (
        <p className="mt-3 text-[11px] font-mono text-[#B4A9B3] text-center">
          Placeholder portrait · Hover or tap to preview color reveal
        </p>
      )}
    </div>
  );
}
