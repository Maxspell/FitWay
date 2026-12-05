"use client";

import { useState, useMemo, useId } from "react";
import { TrendingUp, Sparkles, Scale, Flame, Beef } from "lucide-react";

type UnitSystem = "metric" | "imperial";
type Sex = "male" | "female";
type ExperienceLevel = "beginner" | "intermediate" | "advanced";
type SurplusTier = 0.07 | 0.1;

interface ActivityOption {
  label: string;
  multiplier: number;
}

const ACTIVITY_LEVELS: ActivityOption[] = [
  { label: "Sedentary", multiplier: 1.2 },
  { label: "Light", multiplier: 1.375 },
  { label: "Moderate", multiplier: 1.55 },
  { label: "Active", multiplier: 1.725 },
  { label: "Very Active", multiplier: 1.9 },
];

const EXPERIENCE_TIERS: {
  id: ExperienceLevel;
  label: string;
  years: string;
  monthlyPctMin: number;
  monthlyPctMax: number;
}[] = [
  {
    id: "beginner",
    label: "Beginner",
    years: "<1 yr",
    monthlyPctMin: 1.0,
    monthlyPctMax: 1.5,
  },
  {
    id: "intermediate",
    label: "Intermediate",
    years: "1 to 3 yrs",
    monthlyPctMin: 0.5,
    monthlyPctMax: 1.0,
  },
  {
    id: "advanced",
    label: "Advanced",
    years: "3+ yrs",
    monthlyPctMin: 0.25,
    monthlyPctMax: 0.5,
  },
];

interface QuickScenario {
  id: string;
  label: string;
  sex: Sex;
  age: string;
  heightCm: number;
  weightKg: number;
  activity: number;
  experience: ExperienceLevel;
  surplusTier: SurplusTier;
}

const QUICK_SCENARIOS: QuickScenario[] = [
  {
    id: "beginner",
    label: "Beginner Lean Bulk",
    sex: "male",
    age: "22",
    heightCm: 178,
    weightKg: 72,
    activity: 1.55,
    experience: "beginner",
    surplusTier: 0.1,
  },
  {
    id: "intermediate",
    label: "Intermediate Clean Bulk (+10%)",
    sex: "male",
    age: "27",
    heightCm: 180,
    weightKg: 80,
    activity: 1.725,
    experience: "intermediate",
    surplusTier: 0.1,
  },
  {
    id: "conservative",
    label: "Conservative Surplus (+7%)",
    sex: "female",
    age: "26",
    heightCm: 166,
    weightKg: 58,
    activity: 1.55,
    experience: "intermediate",
    surplusTier: 0.07,
  },
];

const KG_TO_LBS = 2.20462;

export default function LeanBulkCalculator() {
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState<string>("27");

  const [heightCm, setHeightCm] = useState<string>("180");
  const [weightKg, setWeightKg] = useState<string>("80");

  const [heightFt, setHeightFt] = useState<string>("5");
  const [heightIn, setHeightIn] = useState<string>("11");
  const [weightLbs, setWeightLbs] = useState<string>("176");

  const [activity, setActivity] = useState<number>(1.725);
  const [experience, setExperience] = useState<ExperienceLevel>("intermediate");
  const [surplusTier, setSurplusTier] = useState<SurplusTier>(0.1);
  const [activeScenario, setActiveScenario] = useState<string | null>("intermediate");

  const ageId = useId();
  const heightCmId = useId();
  const heightFtId = useId();
  const heightInId = useId();
  const weightId = useId();

  const handleUnitToggle = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;
    if (nextUnit === "imperial") {
      const cm = parseFloat(heightCm);
      if (Number.isFinite(cm) && cm > 0) {
        const totalInches = Math.round(cm / 2.54);
        setHeightFt(String(Math.floor(totalInches / 12)));
        setHeightIn(String(totalInches % 12));
      }
      const kg = parseFloat(weightKg);
      if (Number.isFinite(kg) && kg > 0) {
        setWeightLbs(String(Math.round(kg * KG_TO_LBS)));
      }
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      const totalInches = ft * 12 + inches;
      if (totalInches > 0) {
        setHeightCm(String(Math.round(totalInches * 2.54)));
      }
      const lbs = parseFloat(weightLbs);
      if (Number.isFinite(lbs) && lbs > 0) {
        setWeightKg(String(Math.round((lbs / KG_TO_LBS) * 10) / 10));
      }
    }
    setUnit(nextUnit);
  };

  const applyScenario = (scenario: QuickScenario) => {
    setActiveScenario(scenario.id);
    setSex(scenario.sex);
    setAge(scenario.age);
    setActivity(scenario.activity);
    setExperience(scenario.experience);
    setSurplusTier(scenario.surplusTier);

    setHeightCm(String(scenario.heightCm));
    const totalInches = Math.round(scenario.heightCm / 2.54);
    setHeightFt(String(Math.floor(totalInches / 12)));
    setHeightIn(String(totalInches % 12));

    setWeightKg(String(scenario.weightKg));
    setWeightLbs(String(Math.round(scenario.weightKg * KG_TO_LBS)));
  };

  const results = useMemo(() => {
    const a = parseFloat(age);
    let hCm = 0;
    let wKg = 0;

    if (unit === "metric") {
      hCm = parseFloat(heightCm);
      wKg = parseFloat(weightKg);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      hCm = (ft * 12 + inches) * 2.54;
      wKg = (parseFloat(weightLbs) || 0) / KG_TO_LBS;
    }

    if (
      !Number.isFinite(a) ||
      !Number.isFinite(hCm) ||
      !Number.isFinite(wKg) ||
      a < 14 ||
      a > 100 ||
      hCm < 120 ||
      hCm > 240 ||
      wKg < 35 ||
      wKg > 250
    ) {
      return null;
    }

    const baseBmr = 10 * wKg + 6.25 * hCm - 5 * a;
    const bmr = sex === "male" ? baseBmr + 5 : baseBmr - 161;
    const tdee = Math.round(bmr * activity);

    const dailySurplus = Math.round(tdee * surplusTier);
    const targetCalories = tdee + dailySurplus;

    const expObj = EXPERIENCE_TIERS.find((t) => t.id === experience) ?? EXPERIENCE_TIERS[1];
    const minGainKg = Math.round(((wKg * expObj.monthlyPctMin) / 100) * 100) / 100;
    const maxGainKg = Math.round(((wKg * expObj.monthlyPctMax) / 100) * 100) / 100;
    const minGainLbs = Math.round(minGainKg * KG_TO_LBS * 10) / 10;
    const maxGainLbs = Math.round(maxGainKg * KG_TO_LBS * 10) / 10;

    // Surplus Macro Split: Protein 2.0 g/kg (within 1.8-2.2 g/kg), Fat 25%, Carbs remainder
    const proteinGrams = Math.round(wKg * 2.0);
    const proteinCalories = proteinGrams * 4;
    const fatCalories = Math.round(targetCalories * 0.25);
    const fatGrams = Math.round(fatCalories / 9);
    const carbCalories = Math.max(0, targetCalories - proteinCalories - fatCalories);
    const carbGrams = Math.round(carbCalories / 4);

    const proteinPct = Math.round((proteinCalories / targetCalories) * 100);
    const fatPct = Math.round((fatCalories / targetCalories) * 100);
    const carbPct = Math.max(0, 100 - proteinPct - fatPct);

    return {
      tdee,
      dailySurplus,
      targetCalories,
      minGainKg,
      maxGainKg,
      minGainLbs,
      maxGainLbs,
      expObj,
      proteinGrams,
      fatGrams,
      carbGrams,
      proteinPct,
      fatPct,
      carbPct,
    };
  }, [unit, sex, age, heightCm, heightFt, heightIn, weightKg, weightLbs, activity, experience, surplusTier]);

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
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-sm font-medium text-gray-300">Units</span>
              <div
                className="flex bg-white/5 rounded-xl p-1 border border-white/10"
                role="group"
                aria-label="Measurement Units"
              >
                <button
                  type="button"
                  onClick={() => handleUnitToggle("metric")}
                  aria-pressed={unit === "metric"}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                    unit === "metric"
                      ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Metric (kg / cm)
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitToggle("imperial")}
                  aria-pressed={unit === "imperial"}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                    unit === "imperial"
                      ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Imperial (lbs / ft-in)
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
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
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
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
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

          {/* Age, Height, Weight (Zero-CLS min-h-[76px]) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2 min-h-[76px]">
              <label htmlFor={ageId} className="block text-sm font-medium text-gray-300">
                Age (years)
              </label>
              <input
                id={ageId}
                type="number"
                min={14}
                max={100}
                value={age}
                onChange={(e) => {
                  setAge(e.target.value);
                  setActiveScenario(null);
                }}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2 min-h-[76px]">
              {unit === "metric" ? (
                <>
                  <label htmlFor={heightCmId} className="block text-sm font-medium text-gray-300">
                    Height (cm)
                  </label>
                  <input
                    id={heightCmId}
                    type="number"
                    min={120}
                    max={240}
                    value={heightCm}
                    onChange={(e) => {
                      setHeightCm(e.target.value);
                      setActiveScenario(null);
                    }}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                  />
                </>
              ) : (
                <>
                  <span className="block text-sm font-medium text-gray-300">Height (ft / in)</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <label htmlFor={heightFtId} className="sr-only">
                        Feet
                      </label>
                      <input
                        id={heightFtId}
                        type="number"
                        min={4}
                        max={7}
                        value={heightFt}
                        onChange={(e) => {
                          setHeightFt(e.target.value);
                          setActiveScenario(null);
                        }}
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-2.5 py-2.5 pr-6 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-300">
                        ft
                      </span>
                    </div>
                    <div className="relative">
                      <label htmlFor={heightInId} className="sr-only">
                        Inches
                      </label>
                      <input
                        id={heightInId}
                        type="number"
                        min={0}
                        max={11}
                        value={heightIn}
                        onChange={(e) => {
                          setHeightIn(e.target.value);
                          setActiveScenario(null);
                        }}
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-2.5 py-2.5 pr-6 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-300">
                        in
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-2 min-h-[76px]">
              <label htmlFor={weightId} className="block text-sm font-medium text-gray-300">
                Weight ({unit === "metric" ? "kg" : "lbs"})
              </label>
              <input
                id={weightId}
                type="number"
                step="0.1"
                value={unit === "metric" ? weightKg : weightLbs}
                onChange={(e) => {
                  if (unit === "metric") setWeightKg(e.target.value);
                  else setWeightLbs(e.target.value);
                  setActiveScenario(null);
                }}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Activity Level */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-gray-300">Activity Level</span>
            <div
              className="grid grid-cols-2 sm:grid-cols-5 gap-2"
              role="group"
              aria-label="Activity Level"
            >
              {ACTIVITY_LEVELS.map((level) => {
                const isSelected = activity === level.multiplier;
                return (
                  <button
                    key={level.label}
                    type="button"
                    onClick={() => {
                      setActivity(level.multiplier);
                      setActiveScenario(null);
                    }}
                    aria-pressed={isSelected}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors text-center ${
                      isSelected
                        ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                        : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div>{level.label}</div>
                    <div className="text-[11px] opacity-85 tabular-nums">{level.multiplier}x</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Training Experience & Surplus Tier */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-sm font-medium text-gray-300">Training Experience</span>
              <div
                className="grid grid-cols-3 gap-2"
                role="group"
                aria-label="Training Experience"
              >
                {EXPERIENCE_TIERS.map((tier) => {
                  const isSelected = experience === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setExperience(tier.id);
                        setActiveScenario(null);
                      }}
                      aria-pressed={isSelected}
                      className={`px-2 py-2 rounded-xl text-xs font-semibold border transition-colors text-center ${
                        isSelected
                          ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                          : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <div>{tier.label}</div>
                      <div className="text-[10px] opacity-85">{tier.years}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-medium text-gray-300">Surplus Tier</span>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Surplus Tier">
                <button
                  type="button"
                  onClick={() => {
                    setSurplusTier(0.07);
                    setActiveScenario(null);
                  }}
                  aria-pressed={surplusTier === 0.07}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    surplusTier === 0.07
                      ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                      : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div>Conservative</div>
                  <div className="text-[11px] opacity-85 tabular-nums">+7% TDEE</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSurplusTier(0.1);
                    setActiveScenario(null);
                  }}
                  aria-pressed={surplusTier === 0.1}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    surplusTier === 0.1
                      ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                      : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div>Standard</div>
                  <div className="text-[11px] opacity-85 tabular-nums">+10% TDEE</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div
          className="lg:col-span-5 min-h-[380px] p-6 rounded-2xl bg-gradient-to-br from-[#1B2B3B] to-[#162330] border border-white/10 flex flex-col justify-between space-y-5"
          aria-live="polite"
        >
          {results ? (
            <>
              <div className="space-y-4">
                <div className="flex items-start justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF8C00] flex items-center gap-1.5 mb-1">
                      <Flame className="w-4 h-4" /> Target Lean Bulk
                    </span>
                    <div className="text-4xl font-extrabold text-white tabular-nums">
                      {results.targetCalories.toLocaleString()}{" "}
                      <span className="text-base font-normal text-gray-300">kcal/day</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-300 block">Daily Surplus</span>
                    <span className="inline-flex items-center gap-1 text-lg font-bold text-emerald-400 tabular-nums">
                      <TrendingUp className="w-4 h-4" /> +{results.dailySurplus} kcal
                    </span>
                  </div>
                </div>

                {/* Ideal Monthly Weight Gain */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span className="font-semibold text-white">Ideal Monthly Gain Target</span>
                    <span className="tabular-nums text-[#FF8C00] font-semibold">
                      {results.expObj.monthlyPctMin} to {results.expObj.monthlyPctMax}% BW/mo
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                    <div className="text-xl font-extrabold text-white tabular-nums">
                      {results.minGainKg} to {results.maxGainKg} kg/mo
                    </div>
                    <div className="text-sm font-semibold text-gray-300 tabular-nums">
                      ({results.minGainLbs} to {results.maxGainLbs} lbs/mo)
                    </div>
                  </div>
                </div>

                {/* Surplus Macro Split */}
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                    <Beef className="w-3.5 h-3.5 text-[#FF8C00]" /> Surplus Macro Split
                  </div>

                  {/* Stacked Bar */}
                  <div className="w-full h-3 rounded-full overflow-hidden flex bg-white/10">
                    <div
                      className="bg-emerald-400 h-full"
                      style={{ width: `${results.proteinPct}%` }}
                      title={`Protein ${results.proteinPct}%`}
                    />
                    <div
                      className="bg-amber-400 h-full"
                      style={{ width: `${results.fatPct}%` }}
                      title={`Fats ${results.fatPct}%`}
                    />
                    <div
                      className="bg-blue-400 h-full"
                      style={{ width: `${results.carbPct}%` }}
                      title={`Carbs ${results.carbPct}%`}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[11px] text-emerald-300 font-semibold block">
                        Protein ({results.proteinPct}%)
                      </span>
                      <span className="text-base font-bold text-white tabular-nums">
                        {results.proteinGrams}g
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[11px] text-amber-300 font-semibold block">
                        Fats ({results.fatPct}%)
                      </span>
                      <span className="text-base font-bold text-white tabular-nums">
                        {results.fatGrams}g
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[11px] text-blue-300 font-semibold block">
                        Carbs ({results.carbPct}%)
                      </span>
                      <span className="text-base font-bold text-white tabular-nums">
                        {results.carbGrams}g
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-gray-300">
                <span>Maintenance TDEE</span>
                <span className="font-bold text-white tabular-nums">
                  {results.tdee.toLocaleString()} kcal/day
                </span>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-300 py-10">
              <Scale className="w-10 h-10 text-[#FF8C00] opacity-60 mb-3" />
              <p className="text-sm">
                Enter valid age, height, and weight values to calculate your lean bulk calorie
                surplus and macro targets.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
