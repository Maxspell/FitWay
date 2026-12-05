import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CheckCircle2, ExternalLink, HeartPulse, ShieldCheck, TableProperties } from "lucide-react";
import HeartRateZoneCalculator from "@/components/calculators/HeartRateZoneCalculator";
import RelatedCalculators from "@/components/calculators/RelatedCalculators";
import FAQSection from "@/components/sections/faq/FAQSection";

export const metadata: Metadata = {
  title: "Heart Rate Zone Calculator — Karvonen & Zone 2",
  description:
    "Calculate your 5 heart rate training zones and Zone 2 aerobic range using the Karvonen Heart Rate Reserve and Tanaka Max HR formulas. Instant BPM guide.",
  alternates: {
    canonical: "/tools/heart-rate-zone-calculator",
  },
  openGraph: {
    title: "Heart Rate Zone Calculator — Karvonen & Zone 2 | FitWay",
    description:
      "Find your personalized 5 heart rate training zones and exact Zone 2 BPM range using the Karvonen Heart Rate Reserve formula.",
    url: "/tools/heart-rate-zone-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Heart Rate Zone Calculator — Karvonen & Zone 2 | FitWay",
    description:
      "Calculate your 5 heart rate zones and Zone 2 aerobic target with the Karvonen formula.",
  },
};

const heartRateFaqs = [
  {
    id: 1,
    question: "Why is the Karvonen formula better than 220 minus age?",
    answer:
      "The classic 220 minus age equation ignores resting heart rate and tends to underestimate maximum heart rate in older adults while overestimating it in younger people. Combining the Tanaka Max HR formula (208 - 0.7 x Age) with the Karvonen Heart Rate Reserve equation accounts for your personal cardiovascular fitness.",
    category: "Formulas",
  },
  {
    id: 2,
    question: "What is Zone 2 cardio and why do endurance coaches emphasize it?",
    answer:
      "Zone 2 sits at 60 to 70 percent of your Heart Rate Reserve. Training in this steady aerobic window stimulates mitochondrial growth, improves capillary density, and increases fat oxidation while generating minimal neuromuscular fatigue, allowing you to accumulate 150 to 180 minutes per week without burning out.",
    category: "Zone 2",
  },
  {
    id: 3,
    question: "How do I measure my resting heart rate accurately?",
    answer:
      "Measure your pulse for 60 seconds first thing in the morning while still lying in bed, before caffeine or checking your phone. If you wear a fitness watch, use your 7-day rolling overnight resting heart rate average for the most consistent input.",
    category: "Measurement",
  },
  {
    id: 4,
    question: "Can I use my own tested maximum heart rate instead of the Tanaka estimate?",
    answer:
      "Yes. Age-based Max HR equations have a standard deviation of roughly 10 bpm across individuals. If you have recorded a true peak heart rate during a supervised VO2max test or an all-out running or cycling field test, enter it in the optional Max HR override field.",
    category: "Accuracy",
  },
  {
    id: 5,
    question: "How should I split my weekly cardio across the 5 heart rate zones?",
    answer:
      "Most endurance and general health programs follow an 80/20 distribution: roughly 80 percent of weekly cardio volume in Zone 1 and Zone 2 to build aerobic capacity, and 20 percent in Zone 4 or Zone 5 intervals to raise lactate threshold and VO2max.",
    category: "Programming",
  },
];

const zonesTable = [
  {
    zone: "Zone 1",
    intensity: "50% to 60% HRR",
    feel: "Very light, effortless nasal breathing",
    adaptation: "Active recovery, blood flow, and warm-up",
  },
  {
    zone: "Zone 2",
    intensity: "60% to 70% HRR",
    feel: "Conversational pace; full sentences possible",
    adaptation: "Aerobic base, mitochondrial density, fat oxidation",
  },
  {
    zone: "Zone 3",
    intensity: "70% to 80% HRR",
    feel: "Moderate-hard; short phrases only",
    adaptation: "Aerobic tempo and sustained muscular endurance",
  },
  {
    zone: "Zone 4",
    intensity: "80% to 90% HRR",
    feel: "Hard; breathing heavy, sustainable 20 to 40 min",
    adaptation: "Lactate threshold clearance and race speed",
  },
  {
    zone: "Zone 5",
    intensity: "90% to 100% HRR",
    feel: "All-out effort; 30 sec to 4 min intervals",
    adaptation: "Peak VO2max and anaerobic power output",
  },
];

export default function HeartRateZoneCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "FitWay Heart Rate Zone Calculator",
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        url: "https://fitway.best/tools/heart-rate-zone-calculator",
        description:
          "Free Karvonen Heart Rate Reserve and Zone 2 calculator using the Tanaka Max HR formula to compute 5 personalized BPM training zones.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Tanaka (208 - 0.7 x Age) maximum heart rate estimation",
          "Karvonen Heart Rate Reserve (HRR) 5-zone BPM calculation",
          "Highlighted Zone 2 aerobic base target and weekly volume guide",
          "Optional tested Max HR override",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: heartRateFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://fitway.best",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Fitness Calculators",
            item: "https://fitway.best/tools",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Heart Rate Zone Calculator",
            item: "https://fitway.best/tools/heart-rate-zone-calculator",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="pt-12 pb-16 bg-[#1B2B3B] text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Hero Header */}
          <div className="text-center mb-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF8C00]/10 border border-[#FF8C00]/20 text-[#FF8C00] text-xs font-bold uppercase tracking-wider">
              <HeartPulse className="w-3.5 h-3.5" aria-hidden="true" /> Karvonen &amp; Zone 2 Precision
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Heart Rate Zone <span className="gradient-text">Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Calculate your five personalized BPM training zones and pinpoint your Zone 2 aerobic base using the Tanaka Max HR and Karvonen Heart Rate Reserve equations.
            </p>
          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-[#243447] rounded-[32px] p-6 sm:p-10 border border-white/10 shadow-2xl mb-16">
            <HeartRateZoneCalculator />
          </div>

          {/* Deep Educational Guide Section (max-w-4xl) */}
          <article className="max-w-4xl mx-auto space-y-12 text-gray-300 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> How the Tanaka and Karvonen Equations Work Together
              </h2>
              <p>
                Most gym cardio machines still rely on the generic &quot;220 minus age&quot; rule, which was never validated for broad adult populations. In 2001,{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/11153730/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Tanaka et al. (2001)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                analyzed data from over 18,000 subjects and established a far more accurate regression formula: <strong>Max HR = 208 &minus; (0.7 &times; Age)</strong>.
              </p>
              <p>
                Once you have your maximum heart rate, the{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/13470504/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Karvonen et al. (1957)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                Heart Rate Reserve (HRR) method subtracts your resting heart rate from your Max HR, multiplies that reserve by your target percentage, and adds your resting heart rate back. Research by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/8133731/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Swain et al. (1994)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                and the ACSM position stand by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/21694556/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Garber et al. (2011)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                support HRR because it aligns closely with percentage of VO2 reserve (%VO2R).
              </p>
            </section>

            {/* 5-Zone Training Table */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <TableProperties className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> The 5 Heart Rate Training Zones Explained
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-300 uppercase text-xs font-semibold border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Zone</th>
                      <th className="py-3 px-4 text-[#FF8C00]">% HRR</th>
                      <th className="py-3 px-4">Perceived Effort</th>
                      <th className="py-3 px-4">Primary Adaptation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium">
                    {zonesTable.map((row) => (
                      <tr key={row.zone} className="hover:bg-white/5">
                        <td className="py-3 px-4 text-white font-bold whitespace-nowrap">{row.zone}</td>
                        <td className="py-3 px-4 text-gray-200 tabular-nums whitespace-nowrap">{row.intensity}</td>
                        <td className="py-3 px-4 text-gray-300">{row.feel}</td>
                        <td className="py-3 px-4 text-gray-300">{row.adaptation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-emerald-400" aria-hidden="true" /> Putting Zone 2 Cardio Into Practice
              </h2>
              <p>
                Many recreational runners and cyclists accidentally spend most of their workouts in Zone 3, which feels productive but creates extra fatigue without maximizing either aerobic base adaptations or peak VO2max stimulus.
              </p>
              <ul className="space-y-2.5 text-sm text-gray-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Use the talk test alongside your heart rate monitor: in Zone 2 you should be able to speak in full sentences without gasping.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Accumulate 150 to 180 minutes per week across brisk incline walking, cycling, rowing, or easy jogging, and add 1 short Zone 4/5 session if your recovery allows.</span>
                </li>
              </ul>
            </section>

            {/* Next Steps */}
            <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#243447] to-[#1B2B3B] border border-white/10 space-y-4">
              <h2 className="text-2xl font-bold text-white">Pair Cardio Zones With Smart Nutrition</h2>
              <p className="text-gray-300">
                Combine structured heart rate training with accurate energy and body composition tracking:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-sm">Check Energy Balance &amp; BMI</h3>
                  <p className="text-xs text-gray-300">
                    Account for your weekly cardio in our{" "}
                    <Link href="/tools/calorie-calculator" className="text-[#FF8C00] underline">
                      Daily Calorie Calculator
                    </Link>{" "}
                    or check your baseline with the{" "}
                    <Link href="/tools/bmi-calculator" className="text-[#FF8C00] underline">
                      BMI Calculator
                    </Link>
                    .
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-sm">Cardio vs. Lifting for Fat Loss</h3>
                  <p className="text-xs text-gray-300">
                    Read our evidence-based breakdown on{" "}
                    <Link href="/blog/cardio-vs-strength-training-weight-loss" className="text-[#FF8C00] underline">
                      cardio vs. strength training for weight loss
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>
          </article>

          {/* Dedicated FAQ Section */}
          <div className="max-w-4xl mx-auto mt-16">
            <FAQSection faqs={heartRateFaqs} includeSchema={false} />
          </div>

          {/* Related Calculators Grid */}
          <RelatedCalculators currentSlug="heart-rate-zone-calculator" />
        </div>
      </div>
    </>
  );
}
