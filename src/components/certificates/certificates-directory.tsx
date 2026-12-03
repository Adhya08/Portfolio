"use client";

import * as React from "react";
import { CERTIFICATES } from "@/data/certificates";
import { getCertificateValidity, formatCertificateDate } from "@/lib/certificate-utils";
import { Card } from "@/components/ui/card";
import { Search, ExternalLink, FileText, Award } from "lucide-react";

const CATEGORY_TABS = [
  { id: "all", label: "All Credentials" },
  { id: "certification", label: "Certifications" },
  { id: "hackathon", label: "Hackathons" },
  { id: "workshop", label: "Workshops" },
  { id: "simulation", label: "Simulations" },
];

export function CertificatesDirectory() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredCerts = React.useMemo(() => {
    return CERTIFICATES.filter((cert) => {
      const matchesTab = activeTab === "all" || cert.type === activeTab;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  if (CERTIFICATES.length === 0) {
    return (
      <Card className="p-10 sm:p-14 rounded-3xl bg-[#18131C] border border-[#342A38] text-center max-w-2xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-[#0E0B10] border border-[#342A38] flex items-center justify-center mx-auto mb-5">
          <Award className="w-7 h-7 text-[#D4B57A]" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6]">
          Certificates coming soon
        </h2>
        <p className="mt-3 text-sm text-[#B4A9B3] leading-relaxed">
          Verified certificates and competition credentials will be published here once supplied.
        </p>
      </Card>
    );
  }

  return (
    <div className="w-full">
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#342A38]">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
                  isActive
                    ? "bg-[#D4B57A] text-[#0E0B10] shadow-sm"
                    : "bg-[#18131C] text-[#B4A9B3] hover:text-[#F4EFE6] border border-[#342A38]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B4A9B3]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search credential or issuer..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#18131C] border border-[#342A38] text-xs text-[#F4EFE6] placeholder:text-[#B4A9B3] focus:outline-none focus:border-[#D4B57A] focus:ring-1 focus:ring-[#D4B57A] font-mono"
          />
        </div>
      </div>

      {filteredCerts.length === 0 ? (
        <div className="py-16 text-center text-[#B4A9B3] font-mono text-sm">
          No certificates found matching your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {filteredCerts.map((cert) => {
            const validity = getCertificateValidity(cert.expiryDate);

            return (
              <Card
                key={cert.id}
                className="p-6 sm:p-7 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-3 py-0.5 rounded-full text-[10px] font-mono font-bold border ${validity.badgeClass}`}
                    >
                      {validity.status}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-[#B4A9B3] font-semibold">
                      {cert.type}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0E0B10] border border-[#342A38] flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-[#D4B57A]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#F4EFE6] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono text-[#D4B57A] font-medium">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  {cert.issueDate && (
                    <div className="mt-6 pt-4 border-t border-[#342A38] flex items-center justify-between text-xs font-mono text-[#B4A9B3]">
                      <span>Issued</span>
                      <span className="text-[#F4EFE6] font-medium">
                        {formatCertificateDate(cert.issueDate)}
                      </span>
                    </div>
                  )}

                  {cert.credentialId && (
                    <div
                      className={`${
                        cert.issueDate ? "mt-2" : "mt-6 pt-4 border-t border-[#342A38]"
                      } flex items-center justify-between text-xs font-mono text-[#B4A9B3] gap-2`}
                    >
                      <span>ID</span>
                      <span className="text-[#F4EFE6] font-medium truncate">
                        {cert.credentialId}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#342A38]">
                  <a
                    href={cert.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0E0B10] border border-[#342A38] hover:bg-[#D4B57A] hover:text-[#0E0B10] hover:border-[#D4B57A] text-[#F4EFE6] text-xs font-mono font-bold transition-all duration-200"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Document</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
