import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { CertificatesDirectory } from "@/components/certificates/certificates-directory";
import { PROFILE } from "@/data/profile";

export const metadata = {
  title: "Certificates & Credentials",
  description: `Certificates and credentials registry for ${PROFILE.name}.`,
};

export default function CertificatesPage() {
  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="max-w-2xl mb-12">
          <Label dotColor="bg-[#D4B57A]">CREDENTIAL REGISTRY</Label>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#F4EFE6] mt-3">
            Certificates &amp; Credentials
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#B4A9B3] leading-relaxed">
            Verified certificates, workshops, and competition credentials for {PROFILE.name}.
          </p>
        </div>

        <CertificatesDirectory />
      </Container>
    </Section>
  );
}
