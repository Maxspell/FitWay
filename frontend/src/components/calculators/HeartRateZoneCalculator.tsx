"use client";

import { useState, useMemo, useId } from "react";
import { HeartPulse, Info, Flame } from "lucide-react";

interface ZoneConfig {
  zone: string;
  name: string;
  minPct: number;
  maxPct: number;
  benefit: string;
  barColor: string;
  badgeColor: string;
}

const ZONES: ZoneConfig[] = [
  {
    zone: "Zone 1",
    name: "Recovery & Warm-Up",
    minPct: 0.5,
    maxPct: 0.6,
    benefit: "Active recovery, circulation, and warm-up",
    barColor: "bg-sky-400",
    badgeColor: "text-sky-300 bg-sky-500/15 border-sky-400/30",
  },
  {
    zone: "Zone 2",
    name: "Aerobic Base & Fat Oxidation",
    minPct: 0.6,
    maxPct: 0.7,
    benefit: "Mitochondrial density, capillary growth, fat metabolism",
    barColor: "bg-emerald-400",
    badgeColor: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
  },
  {
    zone: "Zone 3",
    name: "Aerobic Tempo",
    minPct: 0.7,
    maxPct: 0.8,
    benefit: "Sustained cardiovascular endurance and stamina",
    barColor: "bg-amber-400",
    badgeColor: "text-amber-300 bg-amber-500/15 border-amber-400/30",
  },
  {
    zone: "Zone 4",
    name: "Lactate Threshold",
    minPct: 0.8,
    maxPct: 0.9,
    benefit: "Raises lactate clearance and race-pace speed",
    barColor: "bg-orange-500",
    badgeColor: "text-orange-300 bg-orange-500/15 border-orange-400/30",
  },
  {
    zone: "Zone 5",
    name: "VO2max & Anaerobic",
    minPct: 0.9,
    maxPct: 1.0,
    benefit: "Peak oxygen uptake and short high-power intervals",
    barColor: "bg-rose-500",
    badgeColor: "text-rose-300 bg-rose-500/15 border-rose-400/30",
  },
];

export default function HeartRateZoneCalculator() {
  const [age, setAge] = useState<string>("30");
  const [restingHr, setRestingHr] = useState<string>("65");
  const [knownMaxHr, setKnownMaxHr] = useState<string>("");

  const baseId = useId();

  const results = useMemo(() => {
    const parsedAge = parseFloat(age);
    const parsedRest = parseFloat(restingHr);
    const parsedKnownMax = knownMaxHr.trim() !== "" ? parseFloat(knownMaxHr) : null;

    if (!Number.isFinite(parsedAge) || parsedAge < 14 || parsedAge > 95) {
      return { valid: false as const, error: "Enter an age between 14 and 95 years." };
    }
    if (!Number.isFinite(parsedRest) || parsedRest < 35 || parsedRest > 115) {
      return { valid: false as const, error: "Enter a resting heart rate between 35 and 115 bpm." };
    }

    const tanakaMax = Math.round(208 - 0.7 * parsedAge);
    let effectiveMax = tanakaMax;
    let usingCustomMax = false;

    if (parsedKnownMax !== null) {
      if (!Number.isFinite(parsedKnownMax) || parsedKnownMax < 120 || parsedKnownMax > 230) {
        return {
          valid: false as const,
          error: "Optional Max HR override must be between 120 and 230 bpm.",
        };
      }
      effectiveMax = Math.round(parsedKnownMax);
      usingCustomMax = true;
    }

    if (effectiveMax <= parsedRest + 20) {
      return {
        valid: false as const,
        error: "Max heart rate must be significantly higher than resting heart rate.",
      };
    }

    const hrr = effectiveMax - parsedRest;

    const calculatedZones = ZONES.map((z) => ({
      ...z,
      minBpm: Math.round(hrr * z.minPct + parsedRest),
      maxBpm: Math.round(hrr * z.maxPct + parsedRest),
      pctLabel: `${Math.round(z.minPct * 100)}–${Math.round(z.maxPct * 100)}%`,
    }));

    return {
      valid: true as const,
      effectiveMax,
      tanakaMax,
      usingCustomMax,
      restingHr: Math.round(parsedRest),
      hrr,
      zones: calculatedZones,
      zone2: calculatedZones[1],
    };
  }, [age, restingHr, knownMaxHr]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Inputs */}
      <div className="lg:col-span-5 space-y-5">
        <div className="space-y-2">
          <label htmlFor={`${baseId}-age`} className="block text-sm font-medium text-gray-300">
            Age (years)
          </label>
          <input
            id={`${baseId}-age`}
            type="number"
            min={14}
            max={95}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="30"
            className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
          />
          <p className="text-xs text-gray-300">
            Used in the Tanaka equation (208 &minus; 0.7 &times; Age) to estimate maximum heart rate.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor={`${baseId}-rhr`} className="block text-sm font-medium text-gray-300">
            Resting Heart Rate (bpm)
          </label>
          <input
            id={`${baseId}-rhr`}
            type="number"
            min={35}
            max={115}
            value={restingHr}
            onChange={(e) => setRestingHr(e.target.value)}
            placeholder="65"
            className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
          />
          <p className="text-xs text-gray-300">
            Measure first thing in the morning before getting out of bed for the best accuracy.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor={`${baseId}-maxhr`} className="block text-sm font-medium text-gray-300">
            Known Max Heart Rate (bpm, optional)
          </label>
          <input
            id={`${baseId}-maxhr`}
            type="number"
            min={120}
            max={230}
            value={knownMaxHr}
            onChange={(e) => setKnownMaxHr(e.target.value)}
            placeholder="Leave blank to use Tanaka formula"
            className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
          />
          <p className="text-xs text-gray-300">
            If you have a lab VO2max test or all-out hill sprint reading, enter it here to override the age estimate.
          </p>
        </div>
      </div>

      {/* Right Column: Sticky Results */}
      <div
        className="lg:col-span-7 lg:sticky lg:top-24 min-h-[380px] rounded-2xl bg-gradient-to-br from-[#1E2E3E] to-[#172432] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6"
        aria-live="polite"
      >
        {results.valid ? (
          <>
            {/* Top Summary: Max HR & Heart Rate Reserve */}
            <div className="grid grid-cols-2 gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF8C00] mb-1">
                  {results.usingCustomMax ? "Custom Max HR" : "Tanaka Est. Max HR"}
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                  {results.effectiveMax}{" "}
                  <span className="text-sm font-semibold text-gray-300">bpm</span>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">
                  Heart Rate Reserve (HRR)
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                  {results.hrr}{" "}
                  <span className="text-sm font-semibold text-gray-300">bpm</span>
                </div>
              </div>
            </div>

            {/* Highlighted Zone 2 Aerobic Base Card */}
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>Zone 2 Aerobic Base Target</span>
                </div>
                <span className="text-xs font-semibold text-emerald-200 tabular-nums">
                  60–70% HRR
                </span>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                {results.zone2.minBpm}–{results.zone2.maxBpm}{" "}
                <span className="text-base font-semibold text-gray-300">bpm</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Aim for <strong className="text-white tabular-nums">150–180 minutes per week</strong> in this range to build mitochondrial efficiency and aerobic endurance without overtaxing recovery.
              </p>
            </div>

            {/* 5 Color-Coded BPM Zone Bars */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-300">
                Karvonen 5-Zone Training Breakdown
              </div>

              <div className="space-y-2.5">
                {results.zones.map((z) => {
                  const widthPct = Math.round(z.maxPct * 100);
                  return (
                    <div
                      key={z.zone}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${z.badgeColor}`}
                          >
                            {z.zone}
                          </span>
                          <span className="text-sm font-bold text-white">{z.name}</span>
                        </div>
                        <div className="text-sm font-extrabold text-white tabular-nums">
                          {z.minBpm}–{z.maxBpm} bpm{" "}
                          <span className="text-xs font-normal text-gray-300">({z.pctLabel})</span>
                        </div>
                      </div>

                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                        <div
                          className={`h-full rounded-full ${z.barColor} transition-[width] duration-300`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>

                      <div className="text-xs text-gray-300">{z.benefit}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-gray-300 flex items-start gap-2 pt-1">
              <Info className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                The Karvonen formula personalizes zones using your resting heart rate, making it more accurate than simple % of Max HR charts.
              </span>
            </p>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-3">
            <HeartPulse className="w-10 h-10 text-[#FF8C00]/70" aria-hidden="true" />
            <div className="text-base font-semibold text-white">Check Your Heart Rate Inputs</div>
            <p className="text-sm text-gray-300 max-w-sm">{results.error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
