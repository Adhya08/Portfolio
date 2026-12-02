"use client";

import * as React from "react";
import { Check, ArrowRight } from "lucide-react";
import { DoorData } from "@/data/doors-data";
import Link from "next/link";

interface DoorPanelProps {
  door: DoorData;
}

export function DoorPanel({ door }: DoorPanelProps) {
  return (
    <div className="p-7 sm:p-8 rounded-3xl bg-[#18131C]/95 border border-[#342A38] backdrop-blur-xl shadow-[0_25px_60px_rgba(14,11,16,0.95)] max-w-lg w-full">
      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6] tracking-tight">
        {door.title}
      </h3>

      <p className="mt-2 text-xs font-mono tracking-wider text-[#D4B57A] uppercase font-bold">
        {door.tagline}
      </p>

      <ul className="mt-6 space-y-3">
        {door.checklist.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-xs sm:text-sm text-[#F4EFE6] font-medium"
          >
            <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full bg-[#D4B57A]/15 text-[#D4B57A] border border-[#D4B57A]/40 flex items-center justify-center">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </span>
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 pt-5 border-t border-[#342A38] flex items-center justify-end">
        <Link
          href={door.href}
          className="inline-flex items-center justify-center font-bold rounded-full bg-[#D4B57A] text-[#0E0B10] hover:bg-[#DFC593] px-6 py-2.5 text-xs sm:text-sm shadow-champagne-glow hover:scale-105 active:scale-95 transition-all duration-200 group/btn"
        >
          <span>Enter {door.title}</span>
          <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
