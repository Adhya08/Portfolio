import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { ShieldCheck, Cookie, Lock, Mail, UserCheck } from "lucide-react";
import { ResetCookieButton } from "@/components/chrome/reset-cookie-button";
import { DataPrincipalPortal } from "@/components/privacy/data-principal-portal";
import { PROFILE } from "@/data/profile";

export const metadata = {
  title: "Privacy Notice",
  description: `Privacy notice and data handling practices for ${PROFILE.name}'s portfolio.`,
};

export default function PrivacyPage() {
  return (
    <Section className="py-16 sm:py-24">
      <Container size="narrow">
        <div className="border-b border-[#342A38] pb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Label dotColor="bg-[#D4B57A]">Transparency &amp; Trust</Label>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Privacy Notice
          </h1>
          <p className="text-xs font-mono text-[#B4A9B3] mt-2">
            Data Fiduciary: {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <div className="mt-10 space-y-8 text-sm text-[#B4A9B3] leading-relaxed">
          {/* Section 1 */}
          <Card className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#F4EFE6]">
              <ShieldCheck className="w-5 h-5 text-[#D4B57A]" />
              <h2 className="font-serif text-xl font-bold">1. Data Fiduciary &amp; What This Site Collects</h2>
            </div>
            <p>
              This personal portfolio is operated by <strong className="text-[#F4EFE6]">{PROFILE.name}</strong> (acting as the Data Fiduciary). This site is designed with minimal data collection:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#F4EFE6]">
              <li>No third-party advertising trackers or behavioural profiling scripts are loaded.</li>
              <li>No personal data is sold, rented, or shared with data brokers.</li>
              <li>
                When you submit the <Link href="/contact" className="text-[#D4B57A] underline">Contact form</Link>, your name, email, topic, and message are used solely to reply to your inquiry.
              </li>
            </ul>
          </Card>

          {/* Section 2 */}
          <Card className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#F4EFE6]">
              <Cookie className="w-5 h-5 text-[#D4B57A]" />
              <h2 className="font-serif text-xl font-bold">2. Browser Storage Used</h2>
            </div>
            <p>
              This site stores only lightweight interface preferences in your own browser:
            </p>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-[#0E0B10] border border-[#342A38]">
                <span className="font-mono text-[#F4EFE6] font-semibold">portfolio_lamp_state</span> (Local Storage)
                <p className="text-[#B4A9B3] mt-0.5">Remembers whether the ambient desk lamp toggle is on or off.</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0E0B10] border border-[#342A38]">
                <span className="font-mono text-[#F4EFE6] font-semibold">portfolio_has_entered</span> (Session Storage)
                <p className="text-[#B4A9B3] mt-0.5">Prevents the intro preloader from replaying during the same browsing session.</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0E0B10] border border-[#342A38]">
                <span className="font-mono text-[#F4EFE6] font-semibold">portfolio_analytics_consent</span> (Local Storage)
                <p className="text-[#B4A9B3] mt-0.5">Records whether you acknowledged or declined the privacy preference banner.</p>
              </div>
            </div>
          </Card>

          {/* Section 3 */}
          <Card className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#F4EFE6]">
              <Lock className="w-5 h-5 text-[#D4B57A]" />
              <h2 className="font-serif text-xl font-bold">3. Health AI Prototypes Disclaimer</h2>
            </div>
            <p className="text-xs leading-relaxed">
              Health &amp; clinical research prototypes showcased on this site (<strong className="text-[#F4EFE6]">Cardiac Analyst</strong>, <strong className="text-[#F4EFE6]">PneumoVision</strong>, <strong className="text-[#F4EFE6]">CRC Microbiome Analyst</strong>, and <strong className="text-[#F4EFE6]">PulseIQ</strong>) are strictly research and educational prototypes, not certified medical devices. They do not collect or store patient health records on this portfolio site.
            </p>
          </Card>

          {/* Section 4 */}
          <div id="grievance-officer" className="scroll-mt-24">
            <Card className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-[#F4EFE6]">
                <UserCheck className="w-5 h-5 text-[#D4B57A]" />
                <h2 className="font-serif text-xl font-bold">4. Contact &amp; Data Fiduciary</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-[#0E0B10] border border-[#342A38] space-y-1">
                  <span className="text-[#B4A9B3] block text-[10px] uppercase tracking-wider">Data Fiduciary</span>
                  <p className="text-[#F4EFE6] font-bold text-sm">{PROFILE.name}</p>
                  <p className="text-[#B4A9B3] text-xs">{PROFILE.location}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0E0B10] border border-[#342A38] space-y-1">
                  <span className="text-[#B4A9B3] block text-[10px] uppercase tracking-wider">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[#D4B57A] hover:underline block font-bold text-sm break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Section 5 */}
          <div id="data-principal-rights" className="scroll-mt-24">
            <DataPrincipalPortal />
          </div>

          {/* Section 6 */}
          <Card className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#F4EFE6]">
              <Mail className="w-5 h-5 text-[#D4B57A]" />
              <h2 className="font-serif text-xl font-bold">5. Direct Inquiries</h2>
            </div>
            <p className="text-xs leading-relaxed">
              For any privacy question or data request, email{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-[#D4B57A] font-mono hover:underline">
                {PROFILE.email}
              </a>.
            </p>
          </Card>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <Link href="/" className="font-mono text-[#D4B57A] hover:underline">
              ← Return to Home
            </Link>
            <div className="flex items-center gap-4">
              <a href="#data-principal-rights" className="text-[#D4B57A] font-mono hover:underline">
                Rights Portal ↑
              </a>
              <ResetCookieButton />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
