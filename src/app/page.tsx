import * as React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { HeroSection } from "@/components/hero/hero-section";
import { DoorsStage } from "@/components/doors/doors-stage";
import { TechArsenal } from "@/components/home/tech-arsenal";
import { EducationExperience } from "@/components/home/education-experience";
import { Code2, Trophy, Award, ArrowUpRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <HeroSection />

      {/* Signature Arched Doors Section */}
      <Section
        id="doors-stage"
        className="py-16 sm:py-24 bg-[#18131C]/40 border-t border-[#342A38] relative overflow-hidden"
      >
        <Container size="wide" className="text-center relative z-10 mb-8 sm:mb-12">
          <Label dotColor="bg-[#D4B57A]">Interactive Domain Portals</Label>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#F4EFE6] mt-3 tracking-tight">
            Magic happens behind the doors
          </h2>
          <p className="text-sm sm:text-base text-[#B4A9B3] mt-3 max-w-xl mx-auto leading-relaxed">
            Hover or tap any door to reveal its focus areas, or click to enter the dedicated domain case studies.
          </p>
        </Container>

        <div className="w-full">
          <DoorsStage />
        </div>
      </Section>

      {/* Skills & Stack */}
      <TechArsenal />

      {/* Education & Experience */}
      <EducationExperience />

      {/* Highlights Section */}
      <Section
        id="overview"
        className="bg-[#0E0B10] py-16 sm:py-24 border-t border-[#342A38]"
      >
        <Container size="wide">
          <div className="border-b border-[#342A38] pb-6 mb-8">
            <Label dotColor="bg-[#D4B57A]">Engineering Highlights</Label>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4EFE6] mt-2 tracking-tight">
              Projects, Hackathons &amp; Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Projects */}
            <Card interactive className="p-8 group">
              <Code2 className="w-8 h-8 text-[#D4B57A] mb-4" />
              <Label>GitHub Repositories</Label>
              <h3 className="font-serif text-2xl font-semibold mt-2 text-[#F4EFE6] group-hover:text-[#D4B57A] transition-colors">
                Projects &amp; Case Studies
              </h3>
              <p className="text-sm text-[#B4A9B3] mt-2 leading-relaxed">
                Explore Cardiac Analyst, PneumoVision, ToxiGuard, SecureScan AI, CyberRiskIQ, SamajhLe, Infra-Drishti, and more.
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D4B57A] mt-6 group-hover:underline"
              >
                View All Projects <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Card>

            {/* Card 2: Hackathons */}
            <Card interactive className="p-8 group">
              <Trophy className="w-8 h-8 text-[#D4B57A] mb-4" />
              <Label>Competitive Sprints</Label>
              <h3 className="font-serif text-2xl font-semibold mt-2 text-[#F4EFE6] group-hover:text-[#D4B57A] transition-colors">
                Hackathons
              </h3>
              <p className="text-sm text-[#B4A9B3] mt-2 leading-relaxed">
                Top 3 / 150 at HackFest (Thoughtworks), Top 15 at Vihaan X, Top 20 at Vihaan 9.0, Top 10 at Agent&#123;a&#125;thon, and SIH.
              </p>
              <Link
                href="/hackathons"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D4B57A] mt-6 group-hover:underline"
              >
                Explore Hackathons <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Card>

            {/* Card 3: Certificates */}
            <Card interactive className="p-8 group">
              <Award className="w-8 h-8 text-[#D4B57A] mb-4" />
              <Label>Credential Registry</Label>
              <h3 className="font-serif text-2xl font-semibold mt-2 text-[#F4EFE6] group-hover:text-[#D4B57A] transition-colors">
                Certificates
              </h3>
              <p className="text-sm text-[#B4A9B3] mt-2 leading-relaxed">
                26 verified certificates across FutureSkills Prime AI certifications, Notion workshops, and national hackathons.
              </p>
              <Link
                href="/certificates"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D4B57A] mt-6 group-hover:underline"
              >
                View Certificates <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
