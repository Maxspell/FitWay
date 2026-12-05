"use client";

import { useState, useMemo, useId } from "react";
import { Beef, Info, Utensils } from "lucide-react";

type Unit = "metric" | "imperial";
type AgeGroup = "under40" | "40to59" | "60plus";
type Goal = "fat-loss" | "maintenance" | "muscle-gain" | "athlete";

interface GoalConfig {
  id: Goal;
  label: string;
  minPerKg: number;
  maxPerKg: number;
  midPerKg: number;
  rangeText: string;
  desc: string;
}

const GOALS: GoalConfig[] = [
  {
    id: "fat-loss",
    label: "Fat Loss",
    minPerKg: 2.0,
    maxPerKg: 2.4,
    midPerKg: 2.2,
    rangeText: "2.0–2.4 g/kg",
    desc: "Preserves lean muscle in a calorie deficit",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    minPerKg: 1.6,
    maxPerKg: 1.8,
    midPerKg: 1.7,
    rangeText: "1.6–1.8 g/kg",
    desc: "Supports recovery and daily satiety",
  },
  {
    id: "muscle-gain",
    label: "Muscle Gain",
    minPerKg: 1.8,
    maxPerKg: 2.2,
    midPerKg: 2.0,
    rangeText: "1.8–2.2 g/kg",
    desc: "Maximizes hypertrophy with lifting",
  },
  {
    id: "athlete",
    label: "Athlete",
    minPerKg: 2.2,
    maxPerKg: 2.6,
    midPerKg: 2.4,
    rangeText: "2.2–2.6 g/kg",
    desc: "High-volume training and peak recovery",
  },
];

const AGE_GROUPS: { id: AgeGroup; label: string; multiplier: number; badge: string }[] = [
  { id: "under40", label: "Under 40", multiplier: 1.0, badge: "Baseline" },
  { id: "40to59", label: "40–59", multiplier: 1.1, badge: "+10% MPS" },
  { id: "60plus", label: "60+", multiplier: 1.15, badge: "+15% MPS" },
];

const LEUCINE_BENCHMARK_G = 40;

export default function ProteinCalculator() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [weightKg, setWeightKg] = useState<string>("75");
  const [weightLbs, setWeightLbs] = useState<string>("165");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("under40");
  const [goal, setGoal] = useState<Goal>("muscle-gain");
  const [mealsCount, setMealsCount] = useState<number>(4);

  const weightInputId = useId();

  const handleUnitChange = (nextUnit: Unit) => {
    if (nextUnit === unit) return;
    if (nextUnit === "imperial") {
      const kg = parseFloat(weightKg);
      if (Number.isFinite(kg) && kg > 0) {
        setWeightLbs(String(Math.round(kg * 2.20462)));
      }
    } else {
      const lbs = parseFloat(weightLbs);
      if (Number.isFinite(lbs) && lbs > 0) {
        setWeightKg((lbs / 2.20462).toFixed(1));
      }
    }
    setUnit(nextUnit);
  };

  const results = useMemo(() => {
    const rawKg =
      unit === "metric" ? parseFloat(weightKg) : (parseFloat(weightLbs) || 0) / 2.20462;

    if (!Number.isFinite(rawKg) || rawKg < 30 || rawKg > 250) {
      return null;
    }

    const goalCfg = GOALS.find((g) => g.id === goal) ?? GOALS[2];
    const ageCfg = AGE_GROUPS.find((a) => a.id === ageGroup) ?? AGE_GROUPS[0];

    const minGrams = Math.round(rawKg * goalCfg.minPerKg * ageCfg.multiplier);
    const maxGrams = Math.round(rawKg * goalCfg.maxPerKg * ageCfg.multiplier);
    const targetGrams = Math.round(rawKg * goalCfg.midPerKg * ageCfg.multiplier);

    const gPerKg = (targetGrams / rawKg).toFixed(2);
    const gPerLb = (targetGrams / (rawKg * 2.20462)).toFixed(2);
    const perMealGrams = Math.round(targetGrams / mealsCount);
    const perMealBarPct = Math.min(Math.round((perMealGrams / LEUCINE_BENCHMARK_G) * 100), 100);

    return {
      minGrams,
      maxGrams,
      targetGrams,
      gPerKg,
      gPerLb,
      perMealGrams,
      perMealBarPct,
      goalCfg,
      ageCfg,
    };
  }, [unit, weightKg, weightLbs, ageGroup, goal, mealsCount]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Inputs */}
      <div className="lg:col-span-5 space-y-5">
        {/* Unit Toggle & Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor={weightInputId} className="text-sm font-medium text-gray-300">
              Body Weight ({unit === "metric" ? "kg" : "lbs"})
            </label>
            <div className="inline-flex p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => handleUnitChange("metric")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  unit === "metric"
                    ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Metric (kg)
              </button>
              <button
                type="button"
                onClick={() => handleUnitChange("imperial")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  unit === "imperial"
                    ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Imperial (lbs)
              </button>
            </div>
          </div>

          <input
            id={weightInputId}
            type="number"
            min={unit === "metric" ? 30 : 66}
            max={unit === "metric" ? 250 : 550}
            step="0.5"
            value={unit === "metric" ? weightKg : weightLbs}
            onChange={(e) =>
              unit === "metric" ? setWeightKg(e.target.value) : setWeightLbs(e.target.value)
            }
            placeholder={unit === "metric" ? "75" : "165"}
            className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
          />
        </div>

        {/* Age Group Selector */}
        <div className="space-y-2">
          <span className="block text-sm font-medium text-gray-300">
            Age Group (Anabolic Resistance Adjustment)
          </span>
          <div className="grid grid-cols-3 gap-2">
            {AGE_GROUPS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAgeGroup(item.id)}
                className={`py-2.5 px-2 rounded-xl border text-center transition-colors ${
                  ageGroup === item.id
                    ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                    : "bg-white/5 border-white/10 text-gray-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="text-xs sm:text-sm font-bold">{item.label}</div>
                <div className="text-[11px] opacity-90">{item.badge}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Training Goal Selector */}
        <div className="space-y-2">
          <span className="block text-sm font-medium text-gray-300">Primary Goal</span>
          <div className="grid grid-cols-2 gap-2.5">
            {GOALS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGoal(item.id)}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  goal === item.id
                    ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                    : "bg-white/5 border-white/10 text-gray-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-bold">{item.label}</span>
                  <span className="text-[11px] font-semibold tabular-nums opacity-90">
                    {item.rangeText}
                  </span>
                </div>
                <div className="text-[11px] opacity-90 mt-0.5 leading-snug">{item.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Meals per Day */}
        <div className="space-y-2">
          <span className="block text-sm font-medium text-gray-300">Meals per Day</span>
          <div className="grid grid-cols-4 gap-2">
            {[3, 4, 5, 6].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setMealsCount(num)}
                className={`py-2.5 rounded-xl text-sm font-semibold border tabular-nums transition-colors ${
                  mealsCount === num
                    ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                    : "bg-white/5 border-white/10 text-gray-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Sticky Results */}
      <div
        className="lg:col-span-7 lg:sticky lg:top-24 min-h-[380px] rounded-2xl bg-gradient-to-br from-[#1E2E3E] to-[#172432] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6"
        aria-live="polite"
      >
        {results ? (
          <>
            {/* Top Target & Dual Density Badges */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF8C00] flex items-center gap-1.5 mb-1">
                  <Beef className="w-3.5 h-3.5" aria-hidden="true" />
                  Daily Protein Target ({results.goalCfg.label})
                </div>
                <div className="text-5xl font-extrabold text-white tabular-nums">
                  {results.targetGrams}
                  <span className="text-xl text-gray-300 font-semibold ml-1.5">g/day</span>
                </div>
                <div className="text-xs text-gray-300 mt-1 tabular-nums">
                  Optimal range: <strong className="text-white">{results.minGrams}–{results.maxGrams} g/day</strong>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-col gap-2 sm:items-end">
                <span className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold tabular-nums">
                  {results.gPerKg} g / kg body weight
                </span>
                <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold tabular-nums">
                  {results.gPerLb} g / lb body weight
                </span>
              </div>
            </div>

            {/* Per-Meal Protein Distribution Bars */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#FF8C00]" aria-hidden="true" />
                  <span>Per-Meal Protein Distribution ({mealsCount} meals)</span>
                </div>
                <span className="text-xs text-gray-300 tabular-nums">
                  Scaled vs. 40 g leucine/MPS benchmark
                </span>
              </div>

              <div className="space-y-2.5">
                {Array.from({ length: mealsCount }, (_, idx) => {
                  const isOptimal = results.perMealGrams >= 20;
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-gray-300">Meal {idx + 1}</span>
                        <span className="font-bold text-white tabular-nums">
                          {results.perMealGrams} g protein
                        </span>
                      </div>
                      <div className="relative w-full h-3 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${
                            isOptimal ? "bg-[#FF8C00]" : "bg-amber-400"
                          }`}
                          style={{ width: `${results.perMealBarPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 leading-relaxed">
                {results.perMealGrams >= 20 && results.perMealGrams <= 45 ? (
                  <span>
                    <strong className="text-emerald-300">Optimal MPS dosing:</strong> Each meal provides{" "}
                    <strong className="text-white tabular-nums">{results.perMealGrams} g</strong> of protein, hitting the 20 to 40 g leucine threshold needed to maximally stimulate muscle protein synthesis.
                  </span>
                ) : results.perMealGrams > 45 ? (
                  <span>
                    <strong className="text-white">High per-meal dose ({results.perMealGrams} g):</strong> Larger protein feedings remain fully digested and useful for total daily nitrogen balance, or you can add a 5th meal/shake to spread intake evenly.
                  </span>
                ) : (
                  <span>
                    <strong className="text-amber-300">Below 20 g per meal:</strong> Consider consolidating into fewer meals so each feeding reaches at least 20 to 30 g of high-quality protein.
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-gray-300 flex items-start gap-2 pt-1">
              <Info className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Based on the International Society of Sports Nutrition (ISSN) position stand (1.6 to 2.4 g/kg) with age-adjusted anabolic resistance scaling.
              </span>
            </p>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-3">
            <Beef className="w-10 h-10 text-[#FF8C00]/70" aria-hidden="true" />
            <div className="text-base font-semibold text-white">Enter Your Body Weight</div>
            <p className="text-sm text-gray-300 max-w-sm">
              Provide a body weight between {unit === "metric" ? "30 and 250 kg" : "66 and 550 lbs"} to calculate your daily protein target.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
