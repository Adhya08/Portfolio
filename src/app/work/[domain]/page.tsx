import * as React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { Button } from "@/components/ui/button";
import { DOORS_DATA } from "@/data/doors-data";
import { PROJECTS } from "@/data/projects";
import { DeviceMockup } from "@/components/projects/device-mockup";
import { ArrowLeft, AlertCircle, Shield } from "lucide-react";

interface DomainPageProps {
  params: Promise<{ domain: string }>;
}

export async function generateStaticParams() {
  return DOORS_DATA.map((door) => ({
    domain: door.slug,
  }));
}

export default async function DomainPage({ params }: DomainPageProps) {
  const { domain } = await params;
  const door = DOORS_DATA.find((d) => d.slug === domain);

  if (!door) {
    notFound();
  }

  const projects = PROJECTS.filter((p) => p.domain === door.slug);

  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="mb-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#B4A9B3] hover:text-[#D4B57A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Doors</span>
          </Link>
        </div>

        <div className="border-b border-[#342A38] pb-8">
          <Label dotColor="bg-[#D4B57A]">{door.brassTitle}</Label>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F4EFE6] mt-3">
            {door.title}
          </h1>
          <p className="text-sm sm:text-base text-[#B4A9B3] mt-3 max-w-2xl leading-relaxed">
            {door.tagline}
          </p>
        </div>

        {door.slug === "health-ai" && (
          <div className="mt-8 p-4 rounded-2xl bg-[#7A2E4D]/20 border border-[#7A2E4D]/60 text-[#F4EFE6] text-xs font-mono flex items-center gap-3">
            <AlertCircle className="w-4 h-4 text-[#D4B57A] flex-shrink-0" />
            <span>
              <strong className="text-[#D4B57A]">Notice:</strong> Research and educational prototype, not a medical device.
            </span>
          </div>
        )}

        {projects.length === 0 ? (
          <Card className="mt-12 p-8 sm:p-12 rounded-3xl bg-[#18131C] border border-[#342A38]">
            <div className="flex items-center gap-3 text-[#D4B57A] font-mono text-xs uppercase tracking-wider mb-3">
              <Shield className="w-4 h-4" />
              <span>Learning &amp; Project Focus</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6]">
              {door.title} Track
            </h2>
            <p className="mt-3 text-sm text-[#B4A9B3] max-w-2xl leading-relaxed">
              Currently exploring foundational cybersecurity through Decode Labs internship project work, Linux environments, and OWASP security principles. Public repositories for this track will appear here as they are published.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-mono text-[#F4EFE6]">
              {door.checklist.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-[#D4B57A]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <div className="mt-12 space-y-12">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="p-8 sm:p-12 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="text-xs font-mono tracking-wider text-[#D4B57A] font-semibold uppercase">
                      {project.domainLabel} {project.status ? `· ${project.status}` : ""}
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6] mt-2">
                      {project.title}
                    </h2>
                    <p className="text-xs font-mono text-[#B4A9B3] mt-1">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-[#B4A9B3] mt-4 leading-relaxed max-w-xl">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.stack.map((tag, tIdx) => (
                        <Tag key={tIdx} variant="default">
                          {tag}
                        </Tag>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="primary" size="sm" hasArrow arrowType="up-right">
                          View Repository
                        </Button>
                      </a>
                      <Link href={`/projects/${project.slug}`}>
                        <Button variant="outline" size="sm" hasArrow>
                          Case Study
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex justify-center">
                    <DeviceMockup
                      type={project.mockupType}
                      title={project.title}
                      domain={project.domainLabel}
                      stack={project.stack}
                      slug={project.slug}
                      repoUrl={project.repoUrl}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
