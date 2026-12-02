import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PROFILE } from "@/data/profile";
import { DOORS_DATA } from "@/data/doors-data";

export function Footer() {
  return (
    <footer className="mt-20 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Rounded-top Obsidian surface panel */}
        <div className="rounded-t-[32px] md:rounded-t-[44px] bg-[#18131C] border-t border-x border-[#342A38] p-8 sm:p-12 md:p-16">
          <div className="max-w-3xl">
            <Label dotColor="bg-[#D4B57A]">
              Open to AI/ML Internships, Data Science &amp; Applied Research
            </Label>

            <h2 className="mt-6 font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              <span className="text-[#F4EFE6] block">Have a real problem to model and ship?</span>
              <span className="text-[#D4B57A] block mt-1">Let&apos;s build it together.</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#B4A9B3] max-w-xl leading-relaxed">
              {PROFILE.about}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/contact">
                <Button variant="primary" size="lg" hasArrow>
                  Get in touch
                </Button>
              </Link>
              <Link href="/work">
                <Button variant="outline" size="lg">
                  Explore work doors
                </Button>
              </Link>
            </div>
          </div>

          {/* Columns */}
          <div className="mt-16 pt-12 border-t border-[#342A38] grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
            <div>
              <p className="font-mono text-[#F4EFE6] uppercase tracking-wider mb-4 font-bold">
                Domains
              </p>
              <ul className="space-y-2.5 text-[#B4A9B3]">
                {DOORS_DATA.map((door) => (
                  <li key={door.id}>
                    <Link href={door.href} className="hover:text-[#D4B57A] transition-colors">
                      {door.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[#F4EFE6] uppercase tracking-wider mb-4 font-bold">
                Navigate
              </p>
              <ul className="space-y-2.5 text-[#B4A9B3]">
                <li><Link href="/" className="hover:text-[#D4B57A] transition-colors">Home</Link></li>
                <li><Link href="/work" className="hover:text-[#D4B57A] transition-colors">Doors</Link></li>
                <li><Link href="/projects" className="hover:text-[#D4B57A] transition-colors">Projects</Link></li>
                <li><Link href="/hackathons" className="hover:text-[#D4B57A] transition-colors">Hackathons</Link></li>
                <li><Link href="/certificates" className="hover:text-[#D4B57A] transition-colors">Certificates</Link></li>
                <li><Link href="/my-story" className="hover:text-[#D4B57A] transition-colors">My Story</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[#F4EFE6] uppercase tracking-wider mb-4 font-bold">
                Status
              </p>
              <ul className="space-y-2.5 text-[#B4A9B3]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4B57A]" />
                  <span className="text-[#F4EFE6]">Open to AI/ML &amp; Data Science</span>
                </li>
                <li>{PROFILE.location}</li>
                <li>{PROFILE.college}</li>
                <li>B.Tech CSE · 2025–2029</li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[#F4EFE6] uppercase tracking-wider mb-4 font-bold">
                Connect
              </p>
              <ul className="space-y-2.5 text-[#B4A9B3]">
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4B57A] transition-colors"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4B57A] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-[#D4B57A] transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                </li>
                {PROFILE.resumeUrl && (
                  <li>
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D4B57A] hover:underline transition-colors"
                    >
                      Resume PDF ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Privacy & Data Fiduciary Strip */}
          <div className="mt-8 p-4 rounded-2xl bg-[#0E0B10]/60 border border-[#342A38] flex flex-col md:flex-row md:items-center justify-between text-xs text-[#B4A9B3] gap-3 font-mono">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4B57A]" />
              <span className="text-[#F4EFE6] font-semibold">Data Fiduciary:</span>
              <span>
                <strong className="text-[#F4EFE6]">{PROFILE.name}</strong> ({PROFILE.location})
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#D4B57A] hover:underline"
              >
                {PROFILE.email}
              </a>
              <span className="text-[#342A38]">·</span>
              <Link
                href="/privacy"
                className="text-[#F4EFE6] hover:text-[#D4B57A] transition-colors underline"
              >
                Privacy Notice
              </Link>
              <span className="text-[#342A38]">·</span>
              <Link
                href="/privacy#data-principal-rights"
                className="text-[#F4EFE6] hover:text-[#D4B57A] transition-colors underline"
              >
                Data Rights
              </Link>
            </div>
          </div>

          {/* Bottom copyright line */}
          <div className="mt-8 pt-8 border-t border-[#342A38] flex flex-col sm:flex-row items-center justify-between text-xs text-[#B4A9B3] gap-4">
            <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; Framer Motion.</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy" className="hover:text-[#D4B57A] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/contact" className="hover:text-[#D4B57A] transition-colors">
                Contact
              </Link>
              <a href="#top" className="hover:text-[#D4B57A] transition-colors flex items-center gap-1 font-mono">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
