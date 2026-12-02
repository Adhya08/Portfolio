import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { ProjectsDirectory } from "@/components/projects/projects-directory";
import { PROFILE } from "@/data/profile";

export const metadata = {
  title: "Projects & Case Studies",
  description: `Explore projects built and collaborated on by ${PROFILE.name} across AI/ML, Health AI, and Web Apps.`,
};

export default function ProjectsPage() {
  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="max-w-2xl mb-12">
          <Label dotColor="bg-[#D4B57A]">ENGINEERING DIRECTORY</Label>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#F4EFE6] mt-3">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#B4A9B3] leading-relaxed">
            Machine learning applications, Health AI research prototypes, and collaborative web builds by {PROFILE.name}.
          </p>
        </div>

        <ProjectsDirectory />
      </Container>
    </Section>
  );
}
