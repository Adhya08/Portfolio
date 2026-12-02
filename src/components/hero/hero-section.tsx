"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FlipCard } from "@/components/hero/flip-card";
import { StatusStrip } from "@/components/hero/status-strip";
import { InteractivePortrait } from "@/components/hero/interactive-portrait";
import { PROFILE } from "@/data/profile";
import { Github, Linkedin, ArrowUpRight, FileText } from "lucide-react";

export function HeroSection() {
  return (
    <Section
      glow
      className="pt-16 sm:pt-24 md:pt-28 pb-0 overflow-hidden min-h-[90vh] flex flex-col justify-between"
    >
      <Container size="wide" className="relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left Column */}
          <div className="lg:col-span-7 pb-8 sm:pb-14">
            <div className="flex flex-wrap items-center gap-3">
              <Label dotColor="bg-[#D4B57A]">
                {PROFILE.headline}
              </Label>

              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-[#18131C] hover:bg-[#211A27] text-xs font-mono text-[#D4B57A] border border-[#342A38] hover:border-[#D4B57A]/60 flex items-center gap-1.5 transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="font-semibold">Resume ↗</span>
                </a>
              )}
            </div>

            <div className="mt-4 sm:mt-6">
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F4EFE6] leading-[1.05]">
                Hi, I&apos;m {PROFILE.firstName}.
              </h1>
              <p className="text-xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#B4A9B3] mt-2">
                I am a
              </p>
            </div>

            {/* Tactile Desk-Calendar Flip Card */}
            <div className="mt-6 sm:mt-8">
              <FlipCard roles={PROFILE.roles} autoCycleInterval={3200} />
            </div>

            {/* Short Bio */}
            <p className="mt-6 text-sm sm:text-base text-[#B4A9B3] max-w-xl leading-relaxed">
              {PROFILE.about}
            </p>

            {/* Action Buttons */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link href="/contact">
                <Button variant="primary" size="lg" hasArrow>
                  Get in touch
                </Button>
              </Link>
              <a href="#doors-stage">
                <Button variant="outline" size="lg">
                  See my work ↓
                </Button>
              </a>
              <a href="#skills">
                <Button variant="secondary" size="lg">
                  Skills &amp; Stack
                </Button>
              </a>
            </div>

            {/* Direct Social & Professional Profiles */}
            <div className="mt-6 pt-2 flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-[#B4A9B3] uppercase tracking-wider font-semibold">
                Profiles:
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`GitHub Profile - ${PROFILE.githubHandle}`}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18131C] hover:bg-[#211A27] text-xs font-mono font-semibold text-[#F4EFE6] border border-[#342A38] hover:border-[#D4B57A]/60 transition-all duration-200 group"
              >
                <Github className="w-3.5 h-3.5 text-[#D4B57A]" />
                <span>GitHub</span>
                <span className="text-[#B4A9B3] font-normal">/{PROFILE.githubHandle}</span>
                <ArrowUpRight className="w-3 h-3 text-[#B4A9B3] group-hover:text-[#D4B57A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`LinkedIn Profile - ${PROFILE.name}`}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18131C] hover:bg-[#211A27] text-xs font-mono font-semibold text-[#F4EFE6] border border-[#342A38] hover:border-[#D4B57A]/60 transition-all duration-200 group"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#D4B57A]" />
                <span>LinkedIn</span>
                <span className="text-[#B4A9B3] font-normal">/in/{PROFILE.linkedinHandle}</span>
                <ArrowUpRight className="w-3 h-3 text-[#B4A9B3] group-hover:text-[#D4B57A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Dual-Layer Portrait */}
          <div className="lg:col-span-5 flex justify-center relative self-end pt-4 sm:pt-8 pb-6 lg:pb-10">
            <InteractivePortrait />
          </div>
        </div>
      </Container>

      {/* Bottom Status Strip */}
      <StatusStrip />
    </Section>
  );
}
