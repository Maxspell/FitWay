"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  Dumbbell,
  Apple,
  PieChart,
  Scale,
  Heart,
  Zap,
  Ruler,
  Beef,
  HeartPulse,
  Flame,
  TrendingUp,
  LayoutGrid,
} from "lucide-react";

export interface FitnessToolItem {
  slug: string;
  href: string;
  title: string;
  shortName: string;
  badge: string;
  description: string;
  formula: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  bgAccent: string;
  glowColor: string;
  btnHoverColor: string;
}

export const TOOLS_DATA: FitnessToolItem[] = [
  {
    slug: "one-rep-max-calculator",
    href: "/tools/one-rep-max-calculator",
    title: "1RM & Training Zones",
    shortName: "1RM",
    badge: "Strength",
    description: "Calculate your single-rep max and calibrated percentage zones for compound lifts.",
    formula: "Epley & Brzycki formulas",
    icon: Dumbbell,
    accentColor: "text-rose-400",
    bgAccent: "bg-rose-500/10 border-rose-500/25",
    glowColor: "shadow-[0_0_25px_rgba(244,63,94,0.12)]",
    btnHoverColor: "hover:bg-rose-500",
  },
  {
    slug: "calorie-calculator",
    href: "/tools/calorie-calculator",
    title: "Daily Calorie & TDEE",
    shortName: "Kcal",
    badge: "Metabolism",
    description: "Determine exact maintenance energy and target deficit/surplus calorie counts.",
    formula: "Mifflin-St Jeor formula",
    icon: Apple,
    accentColor: "text-[#FF8C00]",
    bgAccent: "bg-[#FF8C00]/10 border-[#FF8C00]/25",
    glowColor: "shadow-[0_0_25px_rgba(255,140,0,0.12)]",
    btnHoverColor: "hover:bg-[#FF8C00]",
  },
  {
    slug: "macro-calculator",
    href: "/tools/macro-calculator",
    title: "Macro Splitter (P/F/C)",
    shortName: "Macros",
    badge: "Nutrition",
    description: "Calibrate scientific protein, fat, and carb ratios by weight and meal splits.",
    formula: "ISSN clinical standards",
    icon: PieChart,
    accentColor: "text-emerald-400",
    bgAccent: "bg-emerald-500/10 border-emerald-500/25",
    glowColor: "shadow-[0_0_25px_rgba(16,185,129,0.12)]",
    btnHoverColor: "hover:bg-emerald-500",
  },
  {
    slug: "ideal-weight-calculator",
    href: "/tools/ideal-weight-calculator",
    title: "Ideal Body Weight",
    shortName: "Weight",
    badge: "Body Comp",
    description: "Discover healthy reference body weight across 4 clinical formulas and WHO standards.",
    formula: "Devine, Robinson & Miller",
    icon: Heart,
    accentColor: "text-purple-400",
    bgAccent: "bg-purple-500/10 border-purple-500/25",
    glowColor: "shadow-[0_0_25px_rgba(168,85,247,0.12)]",
    btnHoverColor: "hover:bg-purple-500",
  },
  {
    slug: "bmi-calculator",
    href: "/tools/bmi-calculator",
    title: "BMI Calculator",
    shortName: "BMI",
    badge: "Health",
    description: "Quickly assess body mass index against World Health Organization criteria.",
    formula: "WHO Adult Criteria",
    icon: Scale,
    accentColor: "text-blue-400",
    bgAccent: "bg-blue-500/10 border-blue-500/25",
    glowColor: "shadow-[0_0_25px_rgba(59,130,246,0.12)]",
    btnHoverColor: "hover:bg-blue-500",
  },
  {
    slug: "body-fat-calculator",
    href: "/tools/body-fat-calculator",
    title: "Body Fat Percentage",
    shortName: "Body Fat",
    badge: "Body Comp",
    description: "Estimate body fat % and lean body mass with the U.S. Navy tape and BMI equations.",
    formula: "U.S. Navy & Deurenberg",
    icon: Ruler,
    accentColor: "text-cyan-400",
    bgAccent: "bg-cyan-500/10 border-cyan-500/25",
    glowColor: "shadow-[0_0_25px_rgba(34,211,238,0.12)]",
    btnHoverColor: "hover:bg-cyan-500",
  },
  {
    slug: "protein-intake-calculator",
    href: "/tools/protein-intake-calculator",
    title: "Daily Protein Intake",
    shortName: "Protein",
    badge: "Nutrition",
    description: "Find exact daily protein grams and per-meal targets by goal and age.",
    formula: "ISSN Sports Nutrition",
    icon: Beef,
    accentColor: "text-amber-400",
    bgAccent: "bg-amber-500/10 border-amber-500/25",
    glowColor: "shadow-[0_0_25px_rgba(245,158,11,0.12)]",
    btnHoverColor: "hover:bg-amber-500",
  },
  {
    slug: "heart-rate-zone-calculator",
    href: "/tools/heart-rate-zone-calculator",
    title: "Heart Rate Zones",
    shortName: "HR Zones",
    badge: "Cardio",
    description: "Calculate 5 Karvonen BPM zones and pinpoint your Zone 2 aerobic base.",
    formula: "Tanaka & Karvonen HRR",
    icon: HeartPulse,
    accentColor: "text-pink-400",
    bgAccent: "bg-pink-500/10 border-pink-500/25",
    glowColor: "shadow-[0_0_25px_rgba(236,72,153,0.12)]",
    btnHoverColor: "hover:bg-pink-500",
  },
  {
    slug: "calorie-deficit-calculator",
    href: "/tools/calorie-deficit-calculator",
    title: "Calorie Deficit",
    shortName: "Deficit",
    badge: "Fat Loss",
    description: "Plan a sustainable fat loss calorie deficit and projected timeline.",
    formula: "Mifflin-St Jeor Deficit",
    icon: Flame,
    accentColor: "text-orange-400",
    bgAccent: "bg-orange-500/10 border-orange-500/25",
    glowColor: "shadow-[0_0_25px_rgba(249,115,22,0.12)]",
    btnHoverColor: "hover:bg-orange-500",
  },
  {
    slug: "bench-press-1rm-calculator",
    href: "/tools/bench-press-1rm-calculator",
    title: "Bench Press 1RM",
    shortName: "Bench",
    badge: "Strength",
    description: "Estimate bench press 1RM, strength standards, and rep-zone weights.",
    formula: "Epley & Brzycki Bench",
    icon: Dumbbell,
    accentColor: "text-red-400",
    bgAccent: "bg-red-500/10 border-red-500/25",
    glowColor: "shadow-[0_0_25px_rgba(239,68,68,0.12)]",
    btnHoverColor: "hover:bg-red-500",
  },
  {
    slug: "lean-bulk-calorie-calculator",
    href: "/tools/lean-bulk-calorie-calculator",
    title: "Lean Bulk Calories",
    shortName: "Bulk",
    badge: "Muscle Gain",
    description: "Set a controlled calorie surplus for lean muscle growth with minimal fat.",
    formula: "Surplus TDEE Model",
    icon: TrendingUp,
    accentColor: "text-lime-400",
    bgAccent: "bg-lime-500/10 border-lime-500/25",
    glowColor: "shadow-[0_0_25px_rgba(132,204,22,0.12)]",
    btnHoverColor: "hover:bg-lime-500",
  },
];

export interface FitnessToolsSidebarWidgetProps {
  category?: string;
  title?: string;
  className?: string;
}

export default function FitnessToolsSidebarWidget({
  category,
  title = "Fitness Calculators",
  className = "",
}: FitnessToolsSidebarWidgetProps) {
  // Determine smart recommendation based on category context
  const recommendedSlug = useMemo(() => {
    const cat = (category || "").toLowerCase();
    if (cat.includes("bench") || cat.includes("chest")) {
      return "bench-press-1rm-calculator";
    }
    if (cat.includes("bulk") || cat.includes("lean-bulk")) {
      return "lean-bulk-calorie-calculator";
    }
    if (
      cat.includes("strength") ||
      cat.includes("muscle") ||
      cat.includes("hypertrophy") ||
      cat.includes("workout") ||
      cat.includes("legs") ||
      cat.includes("back") ||
      cat.includes("powerlifting")
    ) {
      return "one-rep-max-calculator";
    }
    if (cat.includes("protein")) {
      return "protein-intake-calculator";
    }
    if (
      cat.includes("nutrition") ||
      cat.includes("diet") ||
      cat.includes("macro") ||
      cat.includes("supplement")
    ) {
      return "macro-calculator";
    }
    if (
      cat.includes("hiit") ||
      cat.includes("cardio") ||
      cat.includes("running") ||
      cat.includes("endurance") ||
      cat.includes("heart")
    ) {
      return "heart-rate-zone-calculator";
    }
    if (cat.includes("body-fat") || cat.includes("composition")) {
      return "body-fat-calculator";
    }
    if (
      cat.includes("weight-loss") ||
      cat.includes("fat-loss") ||
      cat.includes("loss") ||
      cat.includes("deficit")
    ) {
      return "calorie-deficit-calculator";
    }
    if (cat.includes("weight") || cat.includes("calorie") || cat.includes("burn")) {
      return "calorie-calculator";
    }
    if (cat.includes("wellness") || cat.includes("health") || cat.includes("recovery")) {
      return "ideal-weight-calculator";
    }
    return "calorie-calculator";
  }, [category]);

  const [activeSlug, setActiveSlug] = useState<string>(recommendedSlug);

  const activeTool = useMemo(
    () => TOOLS_DATA.find((t) => t.slug === activeSlug) || TOOLS_DATA[0],
    [activeSlug]
  );

  const ActiveIcon = activeTool.icon;
  const isRecommended = activeTool.slug === recommendedSlug && Boolean(category);

  return (
    <div
      className={`rounded-3xl bg-[#243447] border border-white/10 p-5 sm:p-6 shadow-xl relative overflow-hidden group ${activeTool.glowColor} transition-shadow duration-500 ${className}`}
    >
      {/* Subtle background glow effect matching active tool */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 rounded-full bg-[#FF8C00]/5 blur-3xl pointer-events-none" />

      {/* Header section */}
      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FF8C00]/15 text-[#FF8C00] border border-[#FF8C00]/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FitWay Suite</span>
        </div>

        <Link
          href="/tools"
          className="text-xs font-medium text-gray-300 hover:text-white inline-flex items-center gap-1 transition-colors group/link"
          title="Open all tools catalog"
        >
          <span>All Tools</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
        <p className="text-xs text-gray-300 mt-1 leading-relaxed">
          Calibrate your training &amp; nutrition with scientifically validated formulas.
        </p>
      </div>

      {/* Mini Icon Tabs Selector */}
      <div className="grid grid-cols-4 gap-1 p-1.5 bg-[#1B2B3B]/80 rounded-2xl border border-white/5 mb-5">
        {TOOLS_DATA.map((tool) => {
          const Icon = tool.icon;
          const isActive = tool.slug === activeSlug;
          const isRec = tool.slug === recommendedSlug && Boolean(category);

          return (
            <button
              key={tool.slug}
              type="button"
              onClick={() => setActiveSlug(tool.slug)}
              title={`${tool.title} ${isRec ? "(Recommended)" : ""}`}
              aria-label={`${tool.title}${isRec ? " (Recommended)" : ""}`}
              className={`relative flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-colors duration-200 ${
                isActive
                  ? `${tool.bgAccent} border text-white shadow-sm`
                  : "text-gray-300 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              {isRec && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FF8C00] ring-2 ring-[#243447]" />
              )}
              <Icon className={`w-3.5 h-3.5 ${isActive ? tool.accentColor : ""}`} />
              <span className="text-[10px] font-medium mt-1 whitespace-nowrap leading-tight">
                {tool.shortName}
              </span>
            </button>
          );
        })}
        <Link
          href="/tools"
          title="View All 11 Tools"
          aria-label="View All 11 Tools"
          className="flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl text-[#FF8C00] hover:bg-white/5 border border-transparent transition-colors"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="text-[10px] font-semibold mt-1 whitespace-nowrap leading-tight">
            All (11)
          </span>
        </Link>
      </div>

      {/* Active Tool Interactive Preview Card */}
      <div className="p-4 rounded-2xl bg-[#1B2B3B] border border-white/5 space-y-3 relative">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl border ${activeTool.bgAccent}`}>
              <ActiveIcon className={`w-5 h-5 ${activeTool.accentColor}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">{activeTool.title}</h3>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[11px] font-semibold text-gray-300">
                  {activeTool.badge}
                </span>
                {isRecommended && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[10px] font-bold bg-[#FF8C00]/20 text-[#FF8C00] border border-[#FF8C00]/40">
                    <Zap className="w-2.5 h-2.5 fill-[#FF8C00]" />
                    Recommended
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-300 leading-relaxed">
          {activeTool.description}
        </p>

        <div className="inline-flex items-center gap-1.5 text-[11px] text-gray-300 font-mono bg-black/30 px-2.5 py-1 rounded-lg border border-white/5 w-full truncate">
          <span className="text-[#FF8C00] font-bold">Standard:</span>
          <span className="truncate">{activeTool.formula}</span>
        </div>

        {/* CTA Launch Button */}
        <Link
          href={activeTool.href}
          className="w-full py-2.5 px-4 rounded-xl bg-[#C25700] hover:bg-[#A34600] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#C25700]/25 transition-colors group/btn"
        >
          <span>Calculate Now</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Footer cross-link to Central Hub */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-gray-300">
        <span>11 Free Interactive Tools</span>
        <Link
          href="/tools"
          className="text-[#FF8C00] hover:text-[#FFA500] font-semibold inline-flex items-center gap-1 transition-colors"
        >
          View Hub
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

