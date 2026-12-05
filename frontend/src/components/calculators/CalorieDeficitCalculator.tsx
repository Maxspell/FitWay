"use client";

import { useState, useMemo, useId } from "react";
import {
  Flame,
  Calendar,
  AlertTriangle,
  Sparkles,
  Scale,
  TrendingDown,
} from "lucide-react";

type UnitSystem = "metric" | "imperial";
type Sex = "male" | "female";

interface ActivityOption {
  label: string;
  multiplier: number;
  desc: string;
}

const ACTIVITY_LEVELS: ActivityOption[] = [
  { label: "Sedentary", multiplier: 1.2, desc: "Desk job, minimal exercise" },
  { label: "Light", multiplier: 1.375, desc: "1 to 3 workouts/week" },
  { label: "Moderate", multiplier: 1.55, desc: "3 to 5 workouts/week" },
  { label: "Active", multiplier: 1.725, desc: "6 to 7 workouts/week" },
  { label: "Very Active", multiplier: 1.9, desc: "Physical job or 2x/day" },
];

const METRIC_PACES = [
  { value: 0.25, label: "0.25 kg/wk", tag: "Gentle" },
  { value: 0.5, label: "0.5 kg/wk", tag: "Standard" },
  { value: 0.75, label: "0.75 kg/wk", tag: "Aggressive" },
] as const;

const IMPERIAL_PACES = [
  { value: 0.5, label: "0.5 lbs/wk", tag: "Gentle" },
  { value: 1.0, label: "1.0 lbs/wk", tag: "Standard" },
  { value: 1.5, label: "1.5 lbs/wk", tag: "Aggressive" },
] as const;

interface QuickScenario {
  id: string;
  label: string;
  sex: Sex;
  age: string;
  heightCm: number;
  weightKg: number;
  goalWeightKg: number;
  activity: number;
  paceIndex: 0 | 1 | 2;
}

const QUICK_SCENARIOS: QuickScenario[] = [
  {
    id: "moderate",
    label: "Moderate Cut (-0.5 kg/wk)",
    sex: "male",
    age: "30",
    heightCm: 178,
    weightKg: 84,
    goalWeightKg: 76,
    activity: 1.55,
    paceIndex: 1,
  },
  {
    id: "recomp",
    label: "Gentle Recomp (-0.25 kg/wk)",
    sex: "female",
    age: "28",
    heightCm: 165,
    weightKg: 64,
    goalWeightKg: 60,
    activity: 1.375,
    paceIndex: 0,
  },
  {
    id: "minicut",
    label: "Aggressive Mini-Cut (-0.75 kg/wk)",
    sex: "male",
    age: "26",
    heightCm: 180,
    weightKg: 88,
    goalWeightKg: 82,
    activity: 1.725,
    paceIndex: 2,
  },
];

const KG_TO_LBS = 2.20462;
const KCAL_PER_KG = 7700;

export default function CalorieDeficitCalculator() {
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState<string>("30");

  // Metric states
  const [heightCm, setHeightCm] = useState<string>("178");
  const [weightKg, setWeightKg] = useState<string>("84");
  const [goalWeightKg, setGoalWeightKg] = useState<string>("76");

  // Imperial states
  const [heightFt, setHeightFt] = useState<string>("5");
  const [heightIn, setHeightIn] = useState<string>("10");
  const [weightLbs, setWeightLbs] = useState<string>("185");
  const [goalWeightLbs, setGoalWeightLbs] = useState<string>("168");

  const [activity, setActivity] = useState<number>(1.55);
  const [paceIndex, setPaceIndex] = useState<0 | 1 | 2>(1);
  const [activeScenario, setActiveScenario] = useState<string | null>("moderate");

  const ageId = useId();
  const heightCmId = useId();
  const heightFtId = useId();
  const heightInId = useId();
  const weightId = useId();
  const goalWeightId = useId();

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
      const goalKg = parseFloat(goalWeightKg);
      if (Number.isFinite(goalKg) && goalKg > 0) {
        setGoalWeightLbs(String(Math.round(goalKg * KG_TO_LBS)));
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
      const goalLbs = parseFloat(goalWeightLbs);
      if (Number.isFinite(goalLbs) && goalLbs > 0) {
        setGoalWeightKg(String(Math.round((goalLbs / KG_TO_LBS) * 10) / 10));
      }
    }
    setUnit(nextUnit);
  };

  const applyScenario = (scenario: QuickScenario) => {
    setActiveScenario(scenario.id);
    setSex(scenario.sex);
    setAge(scenario.age);
    setActivity(scenario.activity);
    setPaceIndex(scenario.paceIndex);

    // Populate both metric and imperial states accurately
    setHeightCm(String(scenario.heightCm));
    const totalInches = Math.round(scenario.heightCm / 2.54);
    setHeightFt(String(Math.floor(totalInches / 12)));
    setHeightIn(String(totalInches % 12));

    setWeightKg(String(scenario.weightKg));
    setWeightLbs(String(Math.round(scenario.weightKg * KG_TO_LBS)));

    setGoalWeightKg(String(scenario.goalWeightKg));
    setGoalWeightLbs(String(Math.round(scenario.goalWeightKg * KG_TO_LBS)));
  };

  const results = useMemo(() => {
    const a = parseFloat(age);
    let hCm = 0;
    let currKg = 0;
    let targetKg = 0;

    if (unit === "metric") {
      hCm = parseFloat(heightCm);
      currKg = parseFloat(weightKg);
      targetKg = parseFloat(goalWeightKg);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      hCm = (ft * 12 + inches) * 2.54;
      currKg = (parseFloat(weightLbs) || 0) / KG_TO_LBS;
      targetKg = (parseFloat(goalWeightLbs) || 0) / KG_TO_LBS;
    }

    if (
      !Number.isFinite(a) ||
      !Number.isFinite(hCm) ||
      !Number.isFinite(currKg) ||
      a < 14 ||
      a > 100 ||
      hCm < 120 ||
      hCm > 240 ||
      currKg < 35 ||
      currKg > 280
    ) {
      return null;
    }

    // Mifflin-St Jeor Equation
    const baseBmr = 10 * currKg + 6.25 * hCm - 5 * a;
    const bmr = sex === "male" ? baseBmr + 5 : baseBmr - 161;
    const tdee = Math.round(bmr * activity);

    const paceKgPerWeek =
      unit === "metric"
        ? METRIC_PACES[paceIndex].value
        : IMPERIAL_PACES[paceIndex].value / KG_TO_LBS;

    const desiredDailyDeficit = Math.round((paceKgPerWeek * KCAL_PER_KG) / 7);
    const minSafeFloor = sex === "male" ? 1500 : 1200;
    const rawTargetCalories = tdee - desiredDailyDeficit;
    const hitSafeFloor = rawTargetCalories < minSafeFloor;
    const targetCalories = Math.max(minSafeFloor, rawTargetCalories);
    const actualDailyDeficit = Math.max(0, tdee - targetCalories);

    const effectivePaceKgPerWeek = (actualDailyDeficit * 7) / KCAL_PER_KG;

    const validGoal = Number.isFinite(targetKg) && targetKg > 30 && targetKg < currKg;
    const weightToLoseKg = validGoal ? currKg - targetKg : 0;
    const weightToLoseDisplay =
      unit === "metric"
        ? Math.round(weightToLoseKg * 10) / 10
        : Math.round(weightToLoseKg * KG_TO_LBS * 10) / 10;

    let totalWeeks = 0;
    let estimatedGoalDate = "";
    if (validGoal && effectivePaceKgPerWeek > 0.01) {
      totalWeeks = Math.ceil(weightToLoseKg / effectivePaceKgPerWeek);
      const daysToGoal = Math.round((weightToLoseKg / effectivePaceKgPerWeek) * 7);
      const goalDate = new Date();
      goalDate.setDate(goalDate.getDate() + daysToGoal);
      estimatedGoalDate = goalDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }

    const targetPctOfTdee = tdee > 0 ? Math.min(100, Math.round((targetCalories / tdee) * 100)) : 100;

    return {
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      actualDailyDeficit,
      desiredDailyDeficit,
      minSafeFloor,
      hitSafeFloor,
      validGoal,
      weightToLoseDisplay,
      totalWeeks,
      estimatedGoalDate,
      targetPctOfTdee,
    };
  }, [
    unit,
    sex,
    age,
    heightCm,
    heightFt,
    heightIn,
    weightKg,
    weightLbs,
    goalWeightKg,
    goalWeightLbs,
    activity,
    paceIndex,
  ]);

  const currentPaces = unit === "metric" ? METRIC_PACES : IMPERIAL_PACES;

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
          {/* Unit Toggle & Sex */}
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

          {/* Age & Height (Zero-CLS min-h-[76px]) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3 py-2.5 pr-8 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-300">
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
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3 py-2.5 pr-8 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-300">
                        in
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Current Weight & Goal Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor={weightId} className="block text-sm font-medium text-gray-300">
                Current Weight ({unit === "metric" ? "kg" : "lbs"})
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

            <div className="space-y-2">
              <label htmlFor={goalWeightId} className="block text-sm font-medium text-gray-300">
                Goal Weight ({unit === "metric" ? "kg" : "lbs"})
              </label>
              <input
                id={goalWeightId}
                type="number"
                step="0.1"
                value={unit === "metric" ? goalWeightKg : goalWeightLbs}
                onChange={(e) => {
                  if (unit === "metric") setGoalWeightKg(e.target.value);
                  else setGoalWeightLbs(e.target.value);
                  setActiveScenario(null);
                }}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Activity Level */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-gray-300">
              Activity Level (PAL Multiplier)
            </span>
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
                    title={level.desc}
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

          {/* Weekly Pace */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-gray-300">Weekly Fat Loss Pace</span>
            <div
              className="grid grid-cols-3 gap-2"
              role="group"
              aria-label="Weekly Fat Loss Pace"
            >
              {currentPaces.map((pace, idx) => {
                const isSelected = paceIndex === idx;
                return (
                  <button
                    key={pace.label}
                    type="button"
                    onClick={() => {
                      setPaceIndex(idx as 0 | 1 | 2);
                      setActiveScenario(null);
                    }}
                    aria-pressed={isSelected}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      isSelected
                        ? "bg-[#C25700] hover:bg-[#A34600] border-[#C25700] text-white"
                        : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="tabular-nums">{pace.label}</div>
                    <div className="text-[11px] opacity-85">{pace.tag}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Results */}
        <div
          className="lg:col-span-5 min-h-[380px] p-6 rounded-2xl bg-gradient-to-br from-[#1B2B3B] to-[#162330] border border-white/10 flex flex-col justify-between space-y-5"
          aria-live="polite"
        >
          {results ? (
            <>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF8C00] flex items-center gap-1.5 mb-1">
                      <Flame className="w-4 h-4" /> Daily Target Calories
                    </span>
                    <div className="text-4xl font-extrabold text-white tabular-nums">
                      {results.targetCalories.toLocaleString()}{" "}
                      <span className="text-base font-normal text-gray-300">kcal/day</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-300 block">Daily Deficit</span>
                    <span className="inline-flex items-center gap-1 text-lg font-bold text-emerald-400 tabular-nums">
                      <TrendingDown className="w-4 h-4" /> -{results.actualDailyDeficit} kcal
                    </span>
                  </div>
                </div>

                {/* Safe Minimum Calorie Floor Warning */}
                {results.hitSafeFloor && (
                  <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300 block mb-0.5">
                        Safe Minimum Floor Applied ({results.minSafeFloor.toLocaleString()} kcal)
                      </strong>
                      Your selected pace would drop intake below the clinical floor of{" "}
                      <span className="tabular-nums">{results.minSafeFloor.toLocaleString()}</span>{" "}
                      kcal/day for {sex === "male" ? "men" : "women"}. Calories were clamped to
                      protect lean mass and micronutrient adequacy, and your timeline adjusted
                      accordingly.
                    </div>
                  </div>
                )}

                {/* Estimated Goal Date */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span className="flex items-center gap-1.5 font-semibold text-white">
                      <Calendar className="w-4 h-4 text-[#FF8C00]" /> Estimated Goal Date
                    </span>
                    {results.validGoal && (
                      <span className="tabular-nums text-gray-300">
                        {results.weightToLoseDisplay} {unit === "metric" ? "kg" : "lbs"} to lose
                      </span>
                    )}
                  </div>
                  {results.validGoal && results.estimatedGoalDate ? (
                    <div className="flex items-baseline justify-between pt-1">
                      <div className="text-2xl font-extrabold text-white tabular-nums">
                        {results.estimatedGoalDate}
                      </div>
                      <div className="text-sm font-semibold text-[#FF8C00] tabular-nums">
                        {results.totalWeeks} {results.totalWeeks === 1 ? "week" : "weeks"}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-300 pt-1">
                      Set a goal weight lower than your current weight to project a target date.
                    </p>
                  )}
                </div>

                {/* Maintenance vs Target Comparison Bar */}
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Target vs. Maintenance ({results.tdee.toLocaleString()} kcal)</span>
                    <span className="font-bold text-white tabular-nums">
                      {results.targetPctOfTdee}% of TDEE
                    </span>
                  </div>
                  <div className="w-full h-3.5 rounded-full bg-white/10 overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C25700] to-[#FF8C00] transition-all duration-300"
                      style={{ width: `${results.targetPctOfTdee}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-300 tabular-nums">
                    <span>0 kcal</span>
                    <span>Target: {results.targetCalories.toLocaleString()}</span>
                    <span>TDEE: {results.tdee.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* BMR & Maintenance Summary */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[11px] uppercase tracking-wider text-gray-300 block">
                    Basal (BMR)
                  </span>
                  <span className="text-base font-bold text-white tabular-nums">
                    {results.bmr.toLocaleString()} kcal
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[11px] uppercase tracking-wider text-gray-300 block">
                    Maintenance (TDEE)
                  </span>
                  <span className="text-base font-bold text-white tabular-nums">
                    {results.tdee.toLocaleString()} kcal
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-300 py-10">
              <Scale className="w-10 h-10 text-[#FF8C00] opacity-60 mb-3" />
              <p className="text-sm">
                Enter valid age, height, and weight values to calculate your daily calorie deficit
                and target goal date.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
