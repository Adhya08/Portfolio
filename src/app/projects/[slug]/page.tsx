import * as React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { PROJECTS } from "@/data/projects";
import { DeviceMockup } from "@/components/projects/device-mockup";
import { ArrowLeft, Github, ShieldCheck, Cpu, Code2, AlertCircle } from "lucide-react";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#B4A9B3] hover:text-[#D4B57A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <div className="max-w-3xl border-b border-[#342A38] pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Label dotColor="bg-[#D4B57A]">{project.domainLabel.toUpperCase()}</Label>
            <span className="text-xs font-mono text-[#B4A9B3]">•</span>
            <span className="text-xs font-mono text-[#B4A9B3]">{project.role}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F4EFE6] mt-4">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#B4A9B3] leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4B57A] text-[#0E0B10] text-xs font-mono font-bold hover:bg-[#DFC593] transition-colors shadow-champagne-glow"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>

            <Link
              href={`/work/${project.domain}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#18131C] border border-[#342A38] text-xs font-mono text-[#F4EFE6] hover:border-[#D4B57A]/60 transition-colors"
            >
              <span>View in {project.domainLabel} Door →</span>
            </Link>
          </div>
        </div>

        {project.disclaimer && (
          <div className="mt-8 p-4 rounded-2xl bg-[#7A2E4D]/20 border border-[#7A2E4D] text-[#F4EFE6] text-xs sm:text-sm font-mono flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#D4B57A] flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#D4B57A]">Research Notice: </span>
              <span>{project.disclaimer}</span>
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <DeviceMockup
              type={project.mockupType}
              title={project.title}
              domain={project.domainLabel}
              stack={project.stack}
              slug={project.slug}
              repoUrl={project.repoUrl}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Overview &amp; Implementation</span>
              </div>
              <p className="text-sm text-[#F4EFE6] leading-relaxed">
                {project.body}
              </p>
            </Card>

            <Card className="p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-wider mb-4">
                <Code2 className="w-4 h-4" />
                <span>Technologies</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-[#0E0B10] border border-[#342A38] text-xs font-mono text-[#F4EFE6] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-wider mb-3">
                <Cpu className="w-4 h-4" />
                <span>Role</span>
              </div>
              <p className="text-xs font-mono text-[#B4A9B3]">
                {project.role} · Source code documented in the public GitHub repository.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
