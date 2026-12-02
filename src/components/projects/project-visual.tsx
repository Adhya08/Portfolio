"use client";

import * as React from "react";
import {
  Activity,
  BarChart3,
  CloudRain,
  Coins,
  FileSearch,
  FlaskConical,
  HeartPulse,
  Leaf,
  Lock,
  MessageSquareCode,
  Microscope,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

interface ProjectVisualProps {
  slug: string;
  title: string;
}

export function ProjectVisual({ slug, title }: ProjectVisualProps) {
  if (slug === "infra-drishti") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <CloudRain className="w-4 h-4" />
            <span className="font-bold tracking-wider">INFRA-DRISHTI // RISK MONITOR</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            PROACTIVE
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">ASSETS</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">Roads &amp; Bridges</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">SIGNALS</div>
            <div className="text-sm font-bold text-[#D4B57A] mt-0.5">Weather + Traffic</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">TEAM</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">CodeCrafters</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          <span className="text-[#D4B57A] font-bold">$</span> area-risk-forecast --inputs weather,traffic,history
        </div>
      </div>
    );
  }

  if (slug === "cardiac-analyst") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <HeartPulse className="w-4 h-4" />
            <span className="font-bold tracking-wider">CARDIAC ANALYST // PTB-XL</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#7A2E4D]/30 text-[#F4EFE6] border border-[#7A2E4D]">
            ZERO GEN-AI
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">MACRO AUROC</div>
            <div className="text-sm font-bold text-[#D4B57A] mt-0.5">0.9265</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">STRATIFICATION</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">ASCVD Risk</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">TRIAGE</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">NICE CG95</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Research and educational prototype, not a medical device.
        </div>
      </div>
    );
  }

  if (slug === "pulseiq") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Activity className="w-4 h-4" />
            <span className="font-bold tracking-wider">PULSEIQ // MULTI-SYSTEM</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            0–15 MIN
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">VITALS TRACKED</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">HR · BP · SpO2 · Temp</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">DOMAINS</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Cardio · Neuro · Resp · Mental</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Research and educational prototype, not a medical device.
        </div>
      </div>
    );
  }

  if (slug === "samajhle") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <FileSearch className="w-4 h-4" />
            <span className="font-bold tracking-wider">SAMAJHLE // CLAUSE X-RAY</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            COLLAB
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">INPUT</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">PDF / DOCX / Text</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">AUDIT</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Unfairness &amp; Gaps</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">DECISION</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Safe / Risky / Avoid</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Mapped to Indian laws · Plain-language contract breakdown
        </div>
      </div>
    );
  }

  if (slug === "dash-talk") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <MessageSquareCode className="w-4 h-4" />
            <span className="font-bold tracking-wider">DASH-TALK // AI BI</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#7A2E4D]/30 text-[#F4EFE6] border border-[#7A2E4D]">
            IN PROGRESS
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">QUERYING</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Text &amp; Voice → SQL</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">CHARTS</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Line · Bar · Pie · Heatmap</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Conversational analytics &amp; instant dashboard generation
        </div>
      </div>
    );
  }

  if (slug === "sanjeevani") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Leaf className="w-4 h-4" />
            <span className="font-bold tracking-wider">SANJEEVANI // FRESHNESS NET</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            ZERO-WASTE
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">ML ENGINE</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Decision Trees</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">RISK &lt; 60%</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Buyer Portal</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">RISK &gt;= 60%</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">NGO Rescue Hub</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Fastify + WebSockets + scikit-learn biochemical decay routing
        </div>
      </div>
    );
  }

  if (slug === "toxiguard") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <FlaskConical className="w-4 h-4" />
            <span className="font-bold tracking-wider">TOXIGUARD // TOX21 XAI</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            COLLAB
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">AUC-ROC</div>
            <div className="text-sm font-bold text-[#D4B57A] mt-0.5">0.923</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">F1 SCORE</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">0.852</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">ACCURACY</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">88.4%</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          7,831 Tox21 compounds · RDKit + XGBoost + SHAP attribution
        </div>
      </div>
    );
  }

  if (slug === "securescan-ai") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <ShieldAlert className="w-4 h-4" />
            <span className="font-bold tracking-wider">SECURESCAN 2.0 // DPDP</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#7A2E4D]/30 text-[#F4EFE6] border border-[#7A2E4D]">
            TOP 15 DTU
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">SCANNERS</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Semgrep · Bandit</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">COMPLIANCE</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">India DPDP &apos;23</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">TESTS</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">164 Passed</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          FastAPI + React 18 + Docker + Gitleaks + OSV-Scanner · CyberFocus2410
        </div>
      </div>
    );
  }

  if (slug === "cyberriskiq") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Coins className="w-4 h-4" />
            <span className="font-bold tracking-wider">CYBERRISKIQ // EAL ENGINE</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            SIH 2026
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">METRIC</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Annual Loss (₹)</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">OPTIMIZER</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">0/1 Knapsack</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">VISUALS</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Apache ECharts</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Quantified ROSI &amp; mitigation scenario simulation · CyberFocus2410
        </div>
      </div>
    );
  }

  if (slug === "phishleakguard") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Lock className="w-4 h-4" />
            <span className="font-bold tracking-wider">PHISHLEAK GUARD // HIBP</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            PRIVACY-FIRST
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">RISK INDEX</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">0–100 Phish Score</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">STACK</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Flutter · GPT-4o · HIBP</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Real-time breach &amp; scam check with zero server storage · CyberFocus2410
        </div>
      </div>
    );
  }

  if (slug === "crc-microbiome-analyst") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Microscope className="w-4 h-4" />
            <span className="font-bold tracking-wider">CRC ANALYST // MICROBIOME</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#7A2E4D]/30 text-[#F4EFE6] border border-[#7A2E4D]">
            93/93 TESTS
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">ROC-AUC</div>
            <div className="text-sm font-bold text-[#D4B57A] mt-0.5">0.6935</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">MARKERS</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">2,543 MSP</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">XAI</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">Exact Linear</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Research and educational prototype, not a medical device.
        </div>
      </div>
    );
  }

  if (slug === "pneumovision") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <HeartPulse className="w-4 h-4" />
            <span className="font-bold tracking-wider">PNEUMOVISION // DENSENET-121</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#7A2E4D]/30 text-[#F4EFE6] border border-[#7A2E4D]">
            GRAD-CAM++
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">CALIBRATION</div>
            <div className="text-sm font-bold text-[#D4B57A] mt-0.5">ECE 0.0342</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">LOSS</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">Focal γ=2.0</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">CONSENT</div>
            <div className="text-sm font-bold text-[#F4EFE6] mt-0.5">MST Testnet</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Research and educational prototype, not a medical device.
        </div>
      </div>
    );
  }

  if (slug === "healthvault") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Activity className="w-4 h-4" />
            <span className="font-bold tracking-wider">HEALTHVAULT // PHR PORTAL</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            COLLAB
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">RECORDS</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Reports &amp; Rx Vault</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">STACK</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Node · Express · Gemini</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Centralized personal healthcare records · CyberFocus2410
        </div>
      </div>
    );
  }

  if (slug === "trustledger") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <Coins className="w-4 h-4" />
            <span className="font-bold tracking-wider">TRUSTLEDGER // UNDERWRITING</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            AGENTFIELD
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">SCORING</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Random Forest</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">API</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">FastAPI · Docker</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">LEDGER</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Solidity Audit</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Merchant credit scoring + adversarial payload defense · CyberFocus2410
        </div>
      </div>
    );
  }

  if (slug === "hireloop") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <MessageSquareCode className="w-4 h-4" />
            <span className="font-bold tracking-wider">HIRELOOP // MULTI-AGENT</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            HITL NOTION
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">AGENTS</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Eng Mgr + Finance</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">STATE &amp; LOGS</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Convex + Notion</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Policy-grounded hiring decisions &amp; human escalation · CyberFocus2410
        </div>
      </div>
    );
  }

  if (slug === "launchlens") {
    return (
      <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-4 sm:p-5 border border-[#342A38] flex flex-col justify-between font-mono text-xs overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-[#342A38] pb-2.5">
          <div className="flex items-center gap-2 text-[#D4B57A]">
            <ShieldAlert className="w-4 h-4" />
            <span className="font-bold tracking-wider">LAUNCHLENS // URL AUDITOR</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#18131C] text-[#D4B57A] border border-[#342A38]">
            GEMINI 3
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">CHECKS</div>
            <div className="text-xs font-bold text-[#F4EFE6] mt-0.5">Security &amp; Privacy</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#18131C] border border-[#342A38]">
            <div className="text-[#B4A9B3] text-[10px]">OUTPUT</div>
            <div className="text-xs font-bold text-[#D4B57A] mt-0.5">Breach Risk Scorecard</div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#342A38] text-[10px] text-[#B4A9B3] truncate">
          Automated public-URL functionality &amp; security audit · CyberFocus2410
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[220px] bg-[#0E0B10] rounded-xl p-5 border border-[#342A38] flex flex-col items-center justify-center text-center font-mono">
      <BarChart3 className="w-7 h-7 text-[#D4B57A] mb-2" />
      <p className="text-sm font-bold text-[#F4EFE6]">{title}</p>
      <p className="text-xs text-[#B4A9B3] mt-1 flex items-center gap-1">
        <ShieldCheck className="w-3.5 h-3.5 text-[#D4B57A]" />
        <span>Verified Project Repository</span>
      </p>
    </div>
  );
}
