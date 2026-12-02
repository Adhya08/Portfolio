"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { RopePull } from "@/components/chrome/rope-pull";
import { PROFILE } from "@/data/profile";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "Hackathons", href: "/hackathons" },
  { label: "Certificates", href: "/certificates" },
  { label: "Skills", href: "/skills" },
  { label: "My story", href: "/my-story" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [timeString, setTimeString] = React.useState<string>("");
  const [dateString, setDateString] = React.useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setTimeString(
        now
          .toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })
          .toLowerCase()
      );
      setDateString(
        now.toLocaleDateString("en-US", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#0E0B10]/85 backdrop-blur-md border-b border-[#342A38] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[#F4EFE6] hover:text-[#D4B57A] transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#18131C] border border-[#D4B57A]/50 font-serif text-xs font-bold text-[#D4B57A]">
            {PROFILE.monogram}
          </span>
          <span>{PROFILE.name}</span>
          <span className="text-[#B4A9B3] font-mono text-xs font-normal hidden sm:inline">
            / CSE
          </span>
        </Link>

        {/* Centered Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-xs font-medium tracking-wide transition-colors hover:text-[#D4B57A] relative py-1",
                  isActive
                    ? "text-[#D4B57A] underline underline-offset-8 decoration-1 decoration-[#D4B57A] font-semibold"
                    : "text-[#B4A9B3]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Chrome: Time & Date Pill + Hanging Rope Pull + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-4">
          {timeString && (
            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18131C] border border-[#342A38] text-[11px] font-mono text-[#B4A9B3]">
              <span>Local time</span>
              <span className="text-[#F4EFE6] font-semibold">{timeString}</span>
              <span className="text-[#342A38]">·</span>
              <span>{dateString}</span>
            </div>
          )}

          <RopePull />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#18131C] border border-[#342A38] text-[#F4EFE6] hover:border-[#D4B57A]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B57A]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#18131C] border-b border-[#342A38] px-4 py-4 grid grid-cols-2 gap-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs font-mono transition-colors border",
                  isActive
                    ? "bg-[#D4B57A] text-[#0E0B10] border-[#D4B57A] font-semibold"
                    : "bg-[#0E0B10]/60 text-[#F4EFE6] border-[#342A38] hover:border-[#D4B57A]/40"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
