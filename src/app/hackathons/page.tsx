import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { HACKATHONS } from "@/data/hackathons";
import { PROFILE } from "@/data/profile";
import { Trophy, MapPin } from "lucide-react";

export const metadata = {
  title: "Hackathons",
  description: `Hackathon participation and placements for ${PROFILE.name}: HackFest Thoughtworks (Top 3 / 150), Vihaan X (Top 15), Vihaan 9.0 (Top 20, DTU), Agent{a}thon (Top 10, Paytm), Smart India Hackathon 2025 & 2026.`,
};

export default function HackathonsPage() {
  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="max-w-2xl mb-12">
          <Label dotColor="bg-[#D4B57A]">COMPETITIVE SPRINTS</Label>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#F4EFE6] mt-3">
            Hackathons
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#B4A9B3] leading-relaxed">
            Team sprints, problem framing, and rapid prototyping across university and industry-hosted hackathons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {HACKATHONS.map((hack) => {
            const badgeStyle =
              hack.highlightTone === "gold"
                ? "bg-[#D4B57A] text-[#0E0B10] border-[#D4B57A]"
                : hack.highlightTone === "wine"
                ? "bg-[#7A2E4D]/30 text-[#F4EFE6] border-[#7A2E4D]"
                : "bg-[#0E0B10] text-[#D4B57A] border-[#342A38]";

            return (
              <Card
                key={hack.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs font-mono font-bold border ${badgeStyle}`}
                    >
                      {hack.result}
                    </span>
                    {hack.track && (
                      <span className="text-xs font-mono text-[#B4A9B3]">
                        {hack.track}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6] tracking-tight flex items-center gap-2.5">
                      <Trophy className="w-5 h-5 text-[#D4B57A] flex-shrink-0" />
                      <span>{hack.name}</span>
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm font-mono text-[#D4B57A] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{hack.organiser}</span>
                    </p>
                  </div>

                  <p className="text-sm text-[#B4A9B3] leading-relaxed">
                    {hack.bio}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
