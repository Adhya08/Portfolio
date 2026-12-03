"use client";

import * as React from "react";
import { Send, CheckCircle2, Copy, Check, AlertTriangle, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ContactForm() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    domain: "ai-ml",
    message: "",
    website: "", // honeypot
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [mailtoFallback, setMailtoFallback] = React.useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry · ${formData.domain}] From ${formData.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.domain}\n\n${formData.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setMailtoFallback(null);

    if (formData.name.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (formData.message.trim().length < 10) {
      setErrorMsg("Please enter a message of at least 10 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setIsSubmitted(true);
      } else {
        setErrorMsg(
          data.error || "Unable to send via web form right now. Please use direct email below."
        );
        if (data.configured === false || res.status >= 500) {
          setMailtoFallback(buildMailtoHref());
        }
      }
    } catch {
      setErrorMsg("Network error while sending. Please use your email client below.");
      setMailtoFallback(buildMailtoHref());
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-10 rounded-3xl bg-[#0E0B10] border border-[#D4B57A]/40 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#D4B57A]/15 text-[#D4B57A] mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#F4EFE6] tracking-tight">
          Message Sent
        </h3>
        <p className="text-sm text-[#B4A9B3] max-w-md mx-auto">
          Thank you for reaching out, {formData.name}. Your note has been delivered, and I will reply to{" "}
          <span className="text-[#F4EFE6] font-mono">{formData.email}</span>.
        </p>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: "", email: "", domain: "ai-ml", message: "", website: "" });
            }}
            className="px-6 py-2 rounded-full bg-[#D4B57A] text-[#0E0B10] font-bold text-xs font-mono hover:bg-[#DFC593] transition-colors"
          >
            Send Another Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono font-bold text-[#F4EFE6] uppercase tracking-wider mb-2"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-2xl bg-[#0E0B10] border border-[#342A38] text-sm text-[#F4EFE6] placeholder:text-[#B4A9B3]/60 focus:outline-none focus:border-[#D4B57A] focus:ring-1 focus:ring-[#D4B57A] font-mono transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono font-bold text-[#F4EFE6] uppercase tracking-wider mb-2"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-2xl bg-[#0E0B10] border border-[#342A38] text-sm text-[#F4EFE6] placeholder:text-[#B4A9B3]/60 focus:outline-none focus:border-[#D4B57A] focus:ring-1 focus:ring-[#D4B57A] font-mono transition-all"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-domain"
          className="block text-xs font-mono font-bold text-[#F4EFE6] uppercase tracking-wider mb-2"
        >
          Inquiry Focus
        </label>
        <select
          id="contact-domain"
          value={formData.domain}
          onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
          className="w-full px-4 py-3 rounded-2xl bg-[#0E0B10] border border-[#342A38] text-sm text-[#F4EFE6] focus:outline-none focus:border-[#D4B57A] focus:ring-1 focus:ring-[#D4B57A] font-mono transition-all"
        >
          <option value="ai-ml">AI / ML Internship or Applied Research</option>
          <option value="data-science">Data Science Opportunity</option>
          <option value="web-apps">Web App Collaboration</option>
          <option value="hackathon">Hackathon Team</option>
          <option value="other">General Inquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-mono font-bold text-[#F4EFE6] uppercase tracking-wider mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Share details about the internship, research topic, or project..."
          className="w-full px-4 py-3 rounded-2xl bg-[#0E0B10] border border-[#342A38] text-sm text-[#F4EFE6] placeholder:text-[#B4A9B3]/60 focus:outline-none focus:border-[#D4B57A] focus:ring-1 focus:ring-[#D4B57A] font-mono transition-all"
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#7A2E4D]/25 border border-[#7A2E4D] text-xs font-mono text-[#F4EFE6] space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#D4B57A] flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
          {mailtoFallback && (
            <div>
              <a
                href={mailtoFallback}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4B57A] text-[#0E0B10] font-bold hover:bg-[#DFC593] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open in Email Client ({PROFILE.email})</span>
              </a>
            </div>
          )}
        </div>
      )}

      <div className="pt-2 border-t border-[#342A38] text-[11px] font-mono text-[#B4A9B3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>
          Privacy: Details submitted here are used solely to respond to your inquiry.
        </span>
        <a
          href="/privacy"
          className="text-[#D4B57A] hover:underline flex items-center gap-1"
        >
          Privacy Notice ↗
        </a>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#D4B57A] text-[#0E0B10] font-bold text-xs font-mono hover:bg-[#DFC593] transition-all shadow-champagne-glow active:scale-95 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="text-xs font-mono text-[#B4A9B3] hover:text-[#D4B57A] flex items-center gap-1.5 transition-colors"
        >
          {copiedEmail ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#D4B57A]" />
              <span className="text-[#D4B57A]">Copied to Clipboard</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy {PROFILE.email}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
