"use client";

import { useState, useMemo, useId } from "react";
import { Activity, Info, Ruler, Scale } from "lucide-react";

type Method = "navy" | "bmi";
type Unit = "metric" | "imperial";
type Sex = "male" | "female";

interface AceCategory {
  label: string;
  color: string;
  bg: string;
  border: string;
}

const MEN_SEGMENTS = [
  { label: "Essential", range: "2–5%", min: 2, max: 6, color: "bg-sky-400", width: "20%" },
  { label: "Athletes", range: "6–13%", min: 6, max: 14, color: "bg-emerald-400", width: "20%" },
  { label: "Fitness", range: "14–17%", min: 14, max: 18, color: "bg-green-400", width: "20%" },
  { label: "Average", range: "18–24%", min: 18, max: 25, color: "bg-amber-400", width: "20%" },
  { label: "Obese", range: "25%+", min: 25, max: 40, color: "bg-rose-500", width: "20%" },
];

const WOMEN_SEGMENTS = [
  { label: "Essential", range: "10–13%", min: 10, max: 14, color: "bg-sky-400", width: "20%" },
  { label: "Athletes", range: "14–20%", min: 14, max: 21, color: "bg-emerald-400", width: "20%" },
  { label: "Fitness", range: "21–24%", min: 21, max: 25, color: "bg-green-400", width: "20%" },
  { label: "Average", range: "25–31%", min: 25, max: 32, color: "bg-amber-400", width: "20%" },
  { label: "Obese", range: "32%+", min: 32, max: 48, color: "bg-rose-500", width: "20%" },
];

function getAceCategory(bf: number, sex: Sex): AceCategory {
  if (sex === "male") {
    if (bf < 6) {
      return {
        label: "Essential Fat",
        color: "text-sky-300",
        bg: "bg-sky-500/15",
        border: "border-sky-400/30",
      };
    }
    if (bf < 14) {
      return {
        label: "Athletes",
        color: "text-emerald-300",
        bg: "bg-emerald-500/15",
        border: "border-emerald-400/30",
      };
    }
    if (bf < 18) {
      return {
        label: "Fitness",
        color: "text-green-300",
        bg: "bg-green-500/15",
        border: "border-green-400/30",
      };
    }
    if (bf < 25) {
      return {
        label: "Average",
        color: "text-amber-300",
        bg: "bg-amber-500/15",
        border: "border-amber-400/30",
      };
    }
    return {
      label: "Obese",
      color: "text-rose-300",
      bg: "bg-rose-500/15",
      border: "border-rose-400/30",
    };
  }

  if (bf < 14) {
    return {
      label: "Essential Fat",
      color: "text-sky-300",
      bg: "bg-sky-500/15",
      border: "border-sky-400/30",
    };
  }
  if (bf < 21) {
    return {
      label: "Athletes",
      color: "text-emerald-300",
      bg: "bg-emerald-500/15",
      border: "border-emerald-400/30",
    };
  }
  if (bf < 25) {
    return {
      label: "Fitness",
      color: "text-green-300",
      bg: "bg-green-500/15",
      border: "border-green-400/30",
    };
  }
  if (bf < 32) {
    return {
      label: "Average",
      color: "text-amber-300",
      bg: "bg-amber-500/15",
      border: "border-amber-400/30",
    };
  }
  return {
    label: "Obese",
    color: "text-rose-300",
    bg: "bg-rose-500/15",
    border: "border-rose-400/30",
  };
}

function getSpectrumPercent(bf: number, sex: Sex): number {
  const segments = sex === "male" ? MEN_SEGMENTS : WOMEN_SEGMENTS;
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (bf <= seg.max || i === segments.length - 1) {
      const clamped = Math.max(seg.min, Math.min(bf, seg.max));
      const localRatio = (clamped - seg.min) / (seg.max - seg.min);
      return Math.min(Math.max(i * 20 + localRatio * 20, 2), 98);
    }
  }
  return 50;
}

export default function BodyFatCalculator() {
  const [method, setMethod] = useState<Method>("navy");
  const [unit, setUnit] = useState<Unit>("metric");
  const [sex, setSex] = useState<Sex>("male");

  // Metric state values
  const [heightCm, setHeightCm] = useState<string>("178");
  const [weightKg, setWeightKg] = useState<string>("78");
  const [neckCm, setNeckCm] = useState<string>("38");
  const [waistCm, setWaistCm] = useState<string>("84");
  const [hipCm, setHipCm] = useState<string>("96");

  // Imperial state values
  const [heightFt, setHeightFt] = useState<string>("5");
  const [heightIn, setHeightIn] = useState<string>("10");
  const [weightLbs, setWeightLbs] = useState<string>("172");
  const [neckIn, setNeckIn] = useState<string>("15.0");
  const [waistIn, setWaistIn] = useState<string>("33.1");
  const [hipIn, setHipIn] = useState<string>("37.8");

  // Age for Deurenberg BMI method
  const [age, setAge] = useState<string>("30");

  const baseId = useId();

  const handleUnitChange = (nextUnit: Unit) => {
    if (nextUnit === unit) return;

    if (nextUnit === "imperial") {
      const cm = parseFloat(heightCm);
      if (Number.isFinite(cm) && cm > 0) {
        const totalInches = cm / 2.54;
        const ft = Math.floor(totalInches / 12);
        const inches = Math.round((totalInches - ft * 12) * 10) / 10;
        setHeightFt(String(ft));
        setHeightIn(String(inches));
      }
      const kg = parseFloat(weightKg);
      if (Number.isFinite(kg) && kg > 0) {
        setWeightLbs(String(Math.round(kg * 2.20462)));
      }
      const nCm = parseFloat(neckCm);
      if (Number.isFinite(nCm) && nCm > 0) {
        setNeckIn((nCm / 2.54).toFixed(1));
      }
      const wCm = parseFloat(waistCm);
      if (Number.isFinite(wCm) && wCm > 0) {
        setWaistIn((wCm / 2.54).toFixed(1));
      }
      const hCm = parseFloat(hipCm);
      if (Number.isFinite(hCm) && hCm > 0) {
        setHipIn((hCm / 2.54).toFixed(1));
      }
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      const totalCm = Math.round((ft * 12 + inches) * 2.54);
      if (totalCm > 0) {
        setHeightCm(String(totalCm));
      }
      const lbs = parseFloat(weightLbs);
      if (Number.isFinite(lbs) && lbs > 0) {
        setWeightKg((lbs / 2.20462).toFixed(1));
      }
      const nIn = parseFloat(neckIn);
      if (Number.isFinite(nIn) && nIn > 0) {
        setNeckCm((nIn * 2.54).toFixed(1));
      }
      const wIn = parseFloat(waistIn);
      if (Number.isFinite(wIn) && wIn > 0) {
        setWaistCm((wIn * 2.54).toFixed(1));
      }
      const hIn = parseFloat(hipIn);
      if (Number.isFinite(hIn) && hIn > 0) {
        setHipCm((hIn * 2.54).toFixed(1));
      }
    }

    setUnit(nextUnit);
  };

  const results = useMemo(() => {
    const hCm =
      unit === "metric"
        ? parseFloat(heightCm)
        : ((parseFloat(heightFt) || 0) * 12 + (parseFloat(heightIn) || 0)) * 2.54;
    const wKg =
      unit === "metric" ? parseFloat(weightKg) : (parseFloat(weightLbs) || 0) / 2.20462;

    if (!Number.isFinite(hCm) || !Number.isFinite(wKg) || hCm < 100 || hCm > 250 || wKg < 30 || wKg > 300) {
      return { valid: false as const, error: "Enter a valid height and weight to calculate." };
    }

    let bf = 0;

    if (method === "navy") {
      const nCm = unit === "metric" ? parseFloat(neckCm) : (parseFloat(neckIn) || 0) * 2.54;
      const wCircumCm = unit === "metric" ? parseFloat(waistCm) : (parseFloat(waistIn) || 0) * 2.54;
      const hCircumCm = unit === "metric" ? parseFloat(hipCm) : (parseFloat(hipIn) || 0) * 2.54;

      if (!Number.isFinite(nCm) || !Number.isFinite(wCircumCm) || nCm <= 0 || wCircumCm <= 0) {
        return { valid: false as const, error: "Enter valid neck and waist measurements." };
      }

      if (sex === "male") {
        if (wCircumCm <= nCm) {
          return {
            valid: false as const,
            error: "Waist circumference must be larger than neck circumference.",
          };
        }
        bf =
          495 /
            (1.0324 -
              0.19077 * Math.log10(wCircumCm - nCm) +
              0.15456 * Math.log10(hCm)) -
          450;
      } else {
        if (!Number.isFinite(hCircumCm) || hCircumCm <= 0) {
          return { valid: false as const, error: "Enter a valid hip circumference." };
        }
        if (wCircumCm + hCircumCm <= nCm) {
          return {
            valid: false as const,
            error: "Waist plus hip circumference must exceed neck circumference.",
          };
        }
        bf =
          495 /
            (1.29579 -
              0.35004 * Math.log10(wCircumCm + hCircumCm - nCm) +
              0.221 * Math.log10(hCm)) -
          450;
      }
    } else {
      const parsedAge = parseFloat(age);
      if (!Number.isFinite(parsedAge) || parsedAge < 15 || parsedAge > 100) {
        return { valid: false as const, error: "Enter an age between 15 and 100 years." };
      }
      const heightM = hCm / 100;
      const bmi = wKg / (heightM * heightM);
      const sexFactor = sex === "male" ? 1 : 0;
      bf = 1.2 * bmi + 0.23 * parsedAge - 10.8 * sexFactor - 5.4;
    }

    if (!Number.isFinite(bf) || bf < 2 || bf > 65) {
      return {
        valid: false as const,
        error: "Calculated body fat is outside physiological bounds (2% to 65%). Check your inputs.",
      };
    }

    const roundedBf = Math.round(bf * 10) / 10;
    const fatMassKg = wKg * (roundedBf / 100);
    const leanMassKg = wKg - fatMassKg;
    const fatMassLbs = fatMassKg * 2.20462;
    const leanMassLbs = leanMassKg * 2.20462;
    const category = getAceCategory(roundedBf, sex);
    const spectrumPct = getSpectrumPercent(roundedBf, sex);

    return {
      valid: true as const,
      bf: roundedBf,
      leanPct: Math.round((100 - roundedBf) * 10) / 10,
      fatMassKg: fatMassKg.toFixed(1),
      leanMassKg: leanMassKg.toFixed(1),
      fatMassLbs: fatMassLbs.toFixed(1),
      leanMassLbs: leanMassLbs.toFixed(1),
      category,
      spectrumPct,
    };
  }, [method, unit, sex, heightCm, heightFt, heightIn, weightKg, weightLbs, neckCm, neckIn, waistCm, waistIn, hipCm, hipIn, age]);

  const segments = sex === "male" ? MEN_SEGMENTS : WOMEN_SEGMENTS;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Inputs */}
      <div className="lg:col-span-5 space-y-5">
        {/* Method Toggle */}
        <div className="space-y-2">
          <span className="block text-sm font-medium text-gray-300">Calculation Method</span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              type="button"
              onClick={() => setMethod("navy")}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                method === "navy"
                  ? "bg-[#C25700] hover:bg-[#A34600] text-white shadow-sm"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
              U.S. Navy Tape
            </button>
            <button
              type="button"
              onClick={() => setMethod("bmi")}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                method === "bmi"
                  ? "bg-[#C25700] hover:bg-[#A34600] text-white shadow-sm"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              BMI Estimate
            </button>
          </div>
        </div>

        {/* Unit & Sex Toggles */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <span className="block text-sm font-medium text-gray-300">Units</span>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => handleUnitChange("metric")}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                  unit === "metric"
                    ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Metric
              </button>
              <button
                type="button"
                onClick={() => handleUnitChange("imperial")}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                  unit === "imperial"
                    ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Imperial
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-gray-300">Sex</span>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setSex("male")}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                  sex === "male"
                    ? "bg-[#C25700] hover:bg-[#A34600] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setSex("female")}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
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

        {/* Height Input (min-h-[76px] prevents CLS on unit switch) */}
        <div className="min-h-[76px] space-y-2">
          {unit === "metric" ? (
            <>
              <label htmlFor={`${baseId}-height-cm`} className="block text-sm font-medium text-gray-300">
                Height (cm)
              </label>
              <input
                id={`${baseId}-height-cm`}
                type="number"
                min={100}
                max={250}
                step="0.5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="178"
                className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
              />
            </>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label htmlFor={`${baseId}-height-ft`} className="block text-sm font-medium text-gray-300">
                  Height (ft)
                </label>
                <input
                  id={`${baseId}-height-ft`}
                  type="number"
                  min={3}
                  max={8}
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  placeholder="5"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor={`${baseId}-height-in`} className="block text-sm font-medium text-gray-300">
                  Height (in)
                </label>
                <input
                  id={`${baseId}-height-in`}
                  type="number"
                  min={0}
                  max={11.9}
                  step="0.5"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  placeholder="10"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                />
              </div>
            </div>
          )}
        </div>

        {/* Weight Input */}
        <div className="space-y-2">
          <label htmlFor={`${baseId}-weight`} className="block text-sm font-medium text-gray-300">
            Weight ({unit === "metric" ? "kg" : "lbs"})
          </label>
          <input
            id={`${baseId}-weight`}
            type="number"
            min={unit === "metric" ? 30 : 66}
            max={unit === "metric" ? 300 : 660}
            step="0.5"
            value={unit === "metric" ? weightKg : weightLbs}
            onChange={(e) =>
              unit === "metric" ? setWeightKg(e.target.value) : setWeightLbs(e.target.value)
            }
            placeholder={unit === "metric" ? "78" : "172"}
            className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
          />
        </div>

        {/* Method-Specific Inputs */}
        {method === "navy" ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label htmlFor={`${baseId}-neck`} className="block text-sm font-medium text-gray-300">
                  Neck ({unit === "metric" ? "cm" : "in"})
                </label>
                <input
                  id={`${baseId}-neck`}
                  type="number"
                  min={1}
                  step="0.1"
                  value={unit === "metric" ? neckCm : neckIn}
                  onChange={(e) =>
                    unit === "metric" ? setNeckCm(e.target.value) : setNeckIn(e.target.value)
                  }
                  placeholder={unit === "metric" ? "38" : "15.0"}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor={`${baseId}-waist`} className="block text-sm font-medium text-gray-300">
                  Waist ({unit === "metric" ? "cm" : "in"})
                </label>
                <input
                  id={`${baseId}-waist`}
                  type="number"
                  min={1}
                  step="0.1"
                  value={unit === "metric" ? waistCm : waistIn}
                  onChange={(e) =>
                    unit === "metric" ? setWaistCm(e.target.value) : setWaistIn(e.target.value)
                  }
                  placeholder={unit === "metric" ? "84" : "33.1"}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {sex === "female" && (
              <div className="space-y-2">
                <label htmlFor={`${baseId}-hip`} className="block text-sm font-medium text-gray-300">
                  Hip ({unit === "metric" ? "cm" : "in"})
                </label>
                <input
                  id={`${baseId}-hip`}
                  type="number"
                  min={1}
                  step="0.1"
                  value={unit === "metric" ? hipCm : hipIn}
                  onChange={(e) =>
                    unit === "metric" ? setHipCm(e.target.value) : setHipIn(e.target.value)
                  }
                  placeholder={unit === "metric" ? "96" : "37.8"}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
                />
              </div>
            )}

            <p className="text-xs text-gray-300 leading-relaxed">
              Measure neck below the larynx, waist at the navel for men (narrowest point for women), and hips at the widest point.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <label htmlFor={`${baseId}-age`} className="block text-sm font-medium text-gray-300">
              Age (years)
            </label>
            <input
              id={`${baseId}-age`}
              type="number"
              min={15}
              max={100}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="30"
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-400 rounded-xl px-4 py-3 tabular-nums focus:ring-2 focus:ring-[#FF8C00] focus:outline-none transition-colors"
            />
            <p className="text-xs text-gray-300 leading-relaxed">
              Uses the Deurenberg (1991) BMI-to-body-fat equation. Tape measurements are more accurate for muscular individuals.
            </p>
          </div>
        )}
      </div>

      {/* Right Column: Sticky Results */}
      <div
        className="lg:col-span-7 lg:sticky lg:top-24 min-h-[380px] rounded-2xl bg-gradient-to-br from-[#1E2E3E] to-[#172432] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6"
        aria-live="polite"
      >
        {results.valid ? (
          <>
            {/* Hero BF% & ACE Category Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF8C00] flex items-center gap-1.5 mb-1">
                  <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                  {method === "navy" ? "U.S. Navy Circumference Estimate" : "Deurenberg BMI Estimate"}
                </div>
                <div className="text-5xl font-extrabold text-white tabular-nums">
                  {results.bf.toFixed(1)}
                  <span className="text-2xl text-gray-300 font-bold ml-1">%</span>
                </div>
              </div>

              <div className="sm:text-right">
                <span className="block text-xs text-gray-300 mb-1.5">ACE Fitness Category</span>
                <span
                  className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${results.category.bg} ${results.category.color} ${results.category.border}`}
                >
                  {results.category.label}
                </span>
              </div>
            </div>

            {/* 5-Segment Body Fat Category Spectrum Bar */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs text-gray-300 font-medium">
                <span>Body Fat Category Spectrum ({sex === "male" ? "Men" : "Women"})</span>
                <span className="tabular-nums text-white font-semibold">{results.bf.toFixed(1)}%</span>
              </div>

              <div className="relative pt-2 pb-1">
                <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-white/10" aria-hidden="true">
                  {segments.map((seg) => (
                    <div
                      key={seg.label}
                      className={`h-full ${seg.color} border-r border-[#172432]/60 last:border-r-0`}
                      style={{ width: seg.width }}
                    />
                  ))}
                </div>
                {/* Dynamic Needle Marker */}
                <div
                  className="absolute top-0.5 w-3.5 h-6 -translate-x-1/2 flex flex-col items-center pointer-events-none transition-[left] duration-300"
                  style={{ left: `${results.spectrumPct}%` }}
                  aria-hidden="true"
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-[#172432] shadow-md" />
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1 text-center text-[10px] sm:text-[11px] text-gray-300">
                {segments.map((seg) => (
                  <div key={seg.label} className="space-y-0.5">
                    <div className="font-semibold text-white truncate">{seg.label}</div>
                    <div className="tabular-nums text-gray-300">{seg.range}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lean Mass vs Fat Mass Split Bar + 2 Stat Cards */}
            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-300 font-medium">
                  <span>Lean Body Mass ({results.leanPct}%)</span>
                  <span>Body Fat Mass ({results.bf}%)</span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden flex bg-white/10" aria-hidden="true">
                  <div
                    className="h-full bg-emerald-400 transition-[width] duration-300"
                    style={{ width: `${results.leanPct}%` }}
                  />
                  <div
                    className="h-full bg-[#FF8C00] transition-[width] duration-300"
                    style={{ width: `${results.bf}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Lean Body Mass
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {unit === "metric" ? `${results.leanMassKg} kg` : `${results.leanMassLbs} lbs`}
                  </div>
                  <div className="text-xs text-gray-300 tabular-nums">
                    {unit === "metric" ? `${results.leanMassLbs} lbs` : `${results.leanMassKg} kg`} (muscle, bone, organs)
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FF8C00]/10 border border-[#FF8C00]/20 space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#FF8C00]">
                    Body Fat Mass
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {unit === "metric" ? `${results.fatMassKg} kg` : `${results.fatMassLbs} lbs`}
                  </div>
                  <div className="text-xs text-gray-300 tabular-nums">
                    {unit === "metric" ? `${results.fatMassLbs} lbs` : `${results.fatMassKg} kg`} (essential + storage)
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-300 flex items-start gap-2 pt-1">
              <Info className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                The U.S. Navy equation estimates body fat within roughly 3 to 4% of DEXA scans when tape measurements are taken consistently in the morning.
              </span>
            </p>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-3">
            <Ruler className="w-10 h-10 text-[#FF8C00]/70" aria-hidden="true" />
            <div className="text-base font-semibold text-white">Adjust Your Measurements</div>
            <p className="text-sm text-gray-300 max-w-sm">{results.error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
