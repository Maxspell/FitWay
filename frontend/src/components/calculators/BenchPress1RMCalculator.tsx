"use client";

import { useState, useMemo, useId } from "react";
import { Dumbbell, Trophy, Sparkles, Flame, Shield } from "lucide-react";

type UnitSystem = "kg" | "lbs";
type Sex = "male" | "female";

interface QuickScenario {
  id: string;
  label: string;
  unit: UnitSystem;
  sex: Sex;
  bodyweight: string;
  weightLifted: string;
  reps: number;
}

const QUICK_SCENARIOS: QuickScenario[] = [
  {
    id: "plate1",
    label: "135 lbs × 5 (1 Plate)",
    unit: "lbs",
    sex: "male",
    bodyweight: "175",
    weightLifted: "135",
    reps: 5,
  },
  {
    id: "plate2",
    label: "225 lbs × 5 (2 Plates)",
    unit: "lbs",
    sex: "male",
    bodyweight: "185",
    weightLifted: "225",
    reps: 5,
  },
  {
    id: "kg100",
    label: "100 kg × 3",
    unit: "kg",
    sex: "male",
    bodyweight: "82",
    weightLifted: "100",
    reps: 3,
  },
];

const WORKING_ZONES = [
  { pct: 95, reps: 2, zone: "Peak Strength", badge: "text-red-300 bg-red-500/15 border-red-400/30" },
  { pct: 85, reps: 5, zone: "Heavy Strength", badge: "text-amber-300 bg-amber-500/15 border-amber-400/30" },
  { pct: 75, reps: 10, zone: "Hypertrophy", badge: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30" },
  { pct: 65, reps: 15, zone: "Volume & Technique", badge: "text-blue-300 bg-blue-500/15 border-blue-400/30" },
];

const KG_TO_LBS = 2.20462;

function roundToPlateIncrement(value: number, unit: UnitSystem): number {
  const step = unit === "kg" ? 2.5 : 5;
  return Math.max(unit === "kg" ? 20 : 45, Math.round(value / step) * step);
}

function getStrengthClassification(ratio: number, sex: Sex) {
  if (sex === "male") {
    if (ratio < 0.65) {
      return {
        level: "Untrained",
        color: "text-gray-200 bg-white/10 border-white/20",
      };
    }
    if (ratio < 1.0) {
      return {
        level: "Novice",
        color: "text-blue-300 bg-blue-500/15 border-blue-400/30",
      };
    }
    if (ratio < 1.3) {
      return {
        level: "Intermediate",
        color: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
      };
    }
    if (ratio < 1.7) {
      return {
        level: "Advanced",
        color: "text-amber-300 bg-amber-500/15 border-amber-400/30",
      };
    }
    return {
      level: "Elite",
      color: "text-rose-300 bg-rose-500/15 border-rose-400/30",
    };
  }

  // Female relative bench press standards
  if (ratio < 0.35) {
    return {
      level: "Untrained",
      color: "text-gray-200 bg-white/10 border-white/20",
    };
  }
  if (ratio < 0.55) {
    return {
      level: "Novice",
      color: "text-blue-300 bg-blue-500/15 border-blue-400/30",
    };
  }
  if (ratio < 0.8) {
    return {
      level: "Intermediate",
      color: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    };
  }
  if (ratio < 1.05) {
    return {
      level: "Advanced",
      color: "text-amber-300 bg-amber-500/15 border-amber-400/30",
    };
  }
  return {
    level: "Elite",
    color: "text-rose-300 bg-rose-500/15 border-rose-400/30",
  };
}

export default function BenchPress1RMCalculator() {
  const [unit, setUnit] = useState<UnitSystem>("lbs");
  const [sex, setSex] = useState<Sex>("male");
  const [bodyweight, setBodyweight] = useState<string>("185");
  const [weightLifted, setWeightLifted] = useState<string>("225");
  const [reps, setReps] = useState<number>(5);
  const [activeScenario, setActiveScenario] = useState<string | null>("plate2");

  const bwId = useId();
  const liftedId = useId();
  const repsId = useId();

  const handleUnitToggle = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;
    const bw = parseFloat(bodyweight);
    const wl = parseFloat(weightLifted);

    if (nextUnit === "kg") {
      if (Number.isFinite(bw) && bw > 0) {
        setBodyweight(String(Math.round((bw / KG_TO_LBS) * 10) / 10));
      }
      if (Number.isFinite(wl) && wl > 0) {
        setWeightLifted(String(Math.round((wl / KG_TO_LBS) * 2) / 2));
      }
    } else {
      if (Number.isFinite(bw) && bw > 0) {
        setBodyweight(String(Math.round(bw * KG_TO_LBS)));
      }
      if (Number.isFinite(wl) && wl > 0) {
        setWeightLifted(String(Math.round((wl * KG_TO_LBS) / 5) * 5));
      }
    }
    setUnit(nextUnit);
    setActiveScenario(null);
  };

  const applyScenario = (scenario: QuickScenario) => {
    setActiveScenario(scenario.id);
    setUnit(scenario.unit);
    setSex(scenario.sex);
    setBodyweight(scenario.bodyweight);
    setWeightLifted(scenario.weightLifted);
    setReps(scenario.reps);
  };

  const results = useMemo(() => {
    const w = parseFloat(weightLifted);
    const bw = parseFloat(bodyweight);
    const r = reps;

    if (!Number.isFinite(w) || w <= 0 || r < 1 || r > 12) return null;

    const epley = r === 1 ? w : w * (1 + r / 30);
    const brzycki = r === 1 ? w : w * (36 / (37 - r));
    const lombardi = r === 1 ? w : w * Math.pow(r, 0.1);
    const avg1RM = r === 1 ? Math.round(w) : Math.round((epley + brzycki + lombardi) / 3);

    const hasBw = Number.isFinite(bw) && bw > 20;
    const ratio = hasBw ? avg1RM / bw : null;
    const classification = ratio !== null ? getStrengthClassification(ratio, sex) : null;

    const barWeight = unit === "kg" ? 20 : 45;
    const warmupRamp = [
      { set: 1, label: "Empty Bar", weight: barWeight, reps: 10, pct: "Bar" },
      {
        set: 2,
        label: "50% 1RM",
        weight: roundToPlateIncrement(avg1RM * 0.5, unit),
        reps: 5,
        pct: "50%",
      },
      {
        set: 3,
        label: "70% 1RM",
        weight: roundToPlateIncrement(avg1RM * 0.7, unit),
        reps: 3,
        pct: "70%",
      },
      {
        set: 4,
        label: "85% 1RM",
        weight: roundToPlateIncrement(avg1RM * 0.85, unit),
        reps: 1,
        pct: "85%",
      },
    ];

    const zones = WORKING_ZONES.map((z) => ({
      ...z,
      weight: Math.round((avg1RM * z.pct) / 100),
    }));

    return {
      avg1RM,
      epley: Math.round(epley),
      brzycki: Math.round(brzycki),
      lombardi: Math.round(lombardi),
      ratio: ratio !== null ? ratio.toFixed(2) : null,
      classification,
      warmupRamp,
      zones,
    };
  }, [weightLifted, bodyweight, reps, sex, unit]);

  return (
    <div className="space-y-6">
      {/* Quick Scenarios Bar */}
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#FF8C00]" /> Quick Scenarios
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_SCENARIOS.map((scenario) => {
            const isSelected = activeScenario === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => applyScenario(scenario)}
                aria-pressed={isSelected}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  isSelected
                    ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                    : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-sm font-medium text-gray-300">Weight Unit</span>
              <div
                className="flex bg-white/5 rounded-xl p-1 border border-white/10"
                role="group"
                aria-label="Weight Unit"
              >
                <button
                  type="button"
                  onClick={() => handleUnitToggle("kg")}
                  aria-pressed={unit === "kg"}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    unit === "kg"
                      ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Kilograms (kg)
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitToggle("lbs")}
                  aria-pressed={unit === "lbs"}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    unit === "lbs"
                      ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Pounds (lbs)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-medium text-gray-300">Biological Sex</span>
              <div
                className="flex bg-white/5 rounded-xl p-1 border border-white/10"
                role="group"
                aria-label="Biological Sex"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSex("male");
                    setActiveScenario(null);
                  }}
                  aria-pressed={sex === "male"}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    sex === "male"
                      ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSex("female");
                    setActiveScenario(null);
                  }}
                  aria-pressed={sex === "female"}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    sex === "female"
                      ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Female
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor={bwId} className="block text-sm font-medium text-gray-300">
                Your Bodyweight ({unit})
              </label>
              <input
                id={bwId}
                type="number"
                step="0.5"
                value={bodyweight}
                onChange={(e) => {
                  setBodyweight(e.target.value);
                  setActiveScenario(null);
                }}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor={liftedId} className="block text-sm font-medium text-gray-300">
                Bench Weight Lifted ({unit})
              </label>
              <input
                id={liftedId}
                type="number"
                step="0.5"
                value={weightLifted}
                onChange={(e) => {
                  setWeightLifted(e.target.value);
                  setActiveScenario(null);
                }}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor={repsId} className="block text-sm font-medium text-gray-300">
              Repetitions Completed (1 to 12)
            </label>
            <div className="flex items-center gap-3">
              <input
                id={repsId}
                type="range"
                min={1}
                max={12}
                value={reps}
                onChange={(e) => {
                  setReps(parseInt(e.target.value, 10));
                  setActiveScenario(null);
                }}
                className="flex-1 accent-[#FF8C00] cursor-pointer"
              />
              <span className="w-14 text-center py-2 px-3 bg-white/5 border border-white/10 rounded-xl font-bold text-white tabular-nums">
                {reps}
              </span>
            </div>
            <p className="text-xs text-gray-300">
              Submaximal predictions are most reliable between 2 and 8 clean repetitions.
            </p>
          </div>

          {/* Working Zones Summary on Left for Balanced Height */}
          {results && (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#FF8C00]" /> Training Zones
              </div>
              <div className="grid grid-cols-2 gap-2">
                {results.zones.map((z) => (
                  <div
                    key={z.pct}
                    className="p-2.5 rounded-xl bg-[#1B2B3B] border border-white/5 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-white tabular-nums">
                        {z.pct}% (~{z.reps} reps)
                      </div>
                      <div className="text-[11px] text-gray-300">{z.zone}</div>
                    </div>
                    <div className="text-sm font-extrabold text-[#FF8C00] tabular-nums">
                      {z.weight} {unit}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Results */}
        <div
          className="lg:col-span-6 min-h-[380px] p-6 rounded-2xl bg-gradient-to-br from-[#1B2B3B] to-[#162330] border border-white/10 flex flex-col justify-between space-y-5"
          aria-live="polite"
        >
          {results ? (
            <>
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF8C00] flex items-center gap-1.5 mb-1">
                      <Trophy className="w-4 h-4" /> Estimated Bench 1RM
                    </span>
                    <div className="text-4xl font-extrabold text-white tabular-nums">
                      {results.avg1RM}{" "}
                      <span className="text-lg font-normal text-gray-300">{unit}</span>
                    </div>
                  </div>

                  {results.ratio && results.classification && (
                    <div className="text-right space-y-1">
                      <div className="text-xs text-gray-300">Relative Strength</div>
                      <div className="text-xl font-extrabold text-white tabular-nums">
                        {results.ratio}x BW
                      </div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${results.classification.color}`}
                      >
                        {results.classification.level}
                      </span>
                    </div>
                  )}
                </div>

                {/* Formula Breakdown */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                    <span className="text-[11px] text-gray-300 block">Epley</span>
                    <span className="text-sm font-bold text-white tabular-nums">
                      {results.epley} {unit}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                    <span className="text-[11px] text-gray-300 block">Brzycki</span>
                    <span className="text-sm font-bold text-white tabular-nums">
                      {results.brzycki} {unit}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                    <span className="text-[11px] text-gray-300 block">Lombardi</span>
                    <span className="text-sm font-bold text-white tabular-nums">
                      {results.lombardi} {unit}
                    </span>
                  </div>
                </div>

                {/* Auto-Generated 4-Set Warm-Up Ramp */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#FF8C00]" /> Auto-Generated 4-Set Warm-Up
                    Ramp
                  </div>
                  <div className="space-y-2">
                    {results.warmupRamp.map((item) => (
                      <div
                        key={item.set}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-full bg-[#C25700] text-white font-bold flex items-center justify-center text-xs tabular-nums">
                            {item.set}
                          </span>
                          <span className="font-semibold text-white">{item.label}</span>
                        </div>
                        <div className="font-bold text-[#FF8C00] tabular-nums">
                          {item.weight} {unit} × {item.reps} {item.reps === 1 ? "rep" : "reps"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-300 pt-2 border-t border-white/10">
                Always use safety spotter arms or a qualified spotter before attempting lifts above
                90% of your estimated 1RM.
              </p>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-300 py-10">
              <Dumbbell className="w-10 h-10 text-[#FF8C00] opacity-60 mb-3" />
              <p className="text-sm">
                Enter your bench press weight and repetitions to estimate your 1RM, strength level,
                and warm-up ramp.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
