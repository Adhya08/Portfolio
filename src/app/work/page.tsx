import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { DoorsStage } from "@/components/doors/doors-stage";
import { PROFILE } from "@/data/profile";

export const metadata = {
  title: "Work & Domains",
  description: `Interactive domain portals for ${PROFILE.name}: AI/ML, Health AI, Web Apps, and Cybersecurity.`,
};

export default function WorkPage() {
  return (
    <Section className="py-12 sm:py-16 md:py-20 min-h-screen flex flex-col justify-between overflow-hidden">
      <Container size="wide" className="text-center relative z-10">
        <Label dotColor="bg-[#D4B57A]">Interactive Domain Portals</Label>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F4EFE6] mt-3">
          Magic happens behind the doors
        </h1>
        <p className="text-sm sm:text-base text-[#B4A9B3] mt-3 max-w-xl mx-auto">
          Hover or tap any door to reveal its focus areas, or click to enter the dedicated domain case studies.
        </p>
      </Container>

      <div className="mt-8 sm:mt-12 w-full">
        <DoorsStage />
      </div>
    </Section>
  );
}
