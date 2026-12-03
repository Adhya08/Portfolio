import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/contact/contact-form";
import { PROFILE } from "@/data/profile";
import { Mail, Github, Linkedin, MapPin, Sparkles } from "lucide-react";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${PROFILE.name} for AI/ML internships, data science, applied research, or hackathon teams.`,
};

export default function ContactPage() {
  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <Label dotColor="bg-[#D4B57A]">OPEN TO OPPORTUNITIES</Label>
              <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#F4EFE6] mt-3">
                Let&apos;s Connect
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#B4A9B3] leading-relaxed">
                Open to {PROFILE.openTo.join(", ")}. Feel free to reach out via the form or directly through email or LinkedIn.
              </p>
            </div>

            <div className="space-y-4">
              <Card className="p-6 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0E0B10] border border-[#342A38] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#D4B57A]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-[#B4A9B3] font-semibold">Direct Email</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block text-sm sm:text-base font-bold text-[#F4EFE6] hover:text-[#D4B57A] transition-colors font-mono mt-0.5 break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0E0B10] border border-[#342A38] flex items-center justify-center flex-shrink-0">
                    <Github className="w-5 h-5 text-[#D4B57A]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-[#B4A9B3] font-semibold">GitHub</span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm sm:text-base font-bold text-[#F4EFE6] hover:text-[#D4B57A] transition-colors font-mono mt-0.5 truncate"
                    >
                      github.com/{PROFILE.githubHandle}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0E0B10] border border-[#342A38] flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-5 h-5 text-[#D4B57A]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-[#B4A9B3] font-semibold">LinkedIn</span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm sm:text-base font-bold text-[#F4EFE6] hover:text-[#D4B57A] transition-colors font-mono mt-0.5 truncate"
                    >
                      linkedin.com/in/{PROFILE.linkedinHandle}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 rounded-3xl bg-[#18131C] border border-[#342A38]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0E0B10] border border-[#342A38] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4B57A]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#B4A9B3] font-semibold">Location</span>
                    <div className="text-sm sm:text-base font-bold text-[#F4EFE6] font-mono mt-0.5">
                      {PROFILE.location} ({PROFILE.timezoneLabel})
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <Card className="p-8 sm:p-10 rounded-3xl bg-[#18131C] border border-[#342A38] shadow-2xl">
              <div className="mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Send a Message</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6] mt-1">
                  Direct Note
                </h2>
              </div>

              <ContactForm />
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
