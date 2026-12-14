import { Metadata } from "next";
import Link from "next/link";
import {
  Dumbbell,
  BookOpen,
  TableProperties,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import BenchPress1RMCalculator from "@/components/calculators/BenchPress1RMCalculator";
import RelatedCalculators from "@/components/calculators/RelatedCalculators";
import FAQSection from "@/components/sections/faq/FAQSection";

export const metadata: Metadata = {
  title: "Bench Press 1RM & Strength Standards Calculator",
  description:
    "Estimate your 1-rep max bench press with Epley and Brzycki formulas, compare bodyweight strength standards, and generate a custom warm-up ramp.",
  alternates: {
    canonical: "/tools/bench-press-1rm-calculator",
  },
  openGraph: {
    title: "Bench Press 1RM & Strength Standards Calculator | FitWay",
    description:
      "Calculate your 1-rep max bench press, check relative bodyweight strength standards, and build a 4-set warm-up ramp.",
    url: "/tools/bench-press-1rm-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bench Press 1RM & Strength Standards Calculator | FitWay",
    description:
      "Estimate your bench press 1RM, relative strength ratio, and custom warm-up ramp.",
  },
};

const benchPressFaqs = [
  {
    id: 1,
    question: "Which bench press 1RM formula is most accurate, Epley or Brzycki?",
    answer:
      "Both Epley and Brzycki produce nearly identical estimates between 2 and 8 repetitions. Brzycki tends to be slightly more conservative at higher rep counts, while Epley scales slightly higher above 8 reps. Averaging Epley, Brzycki, and Lombardi gives a balanced estimate across standard working sets.",
    category: "Formulas",
  },
  {
    id: 2,
    question: "What is a good bench press relative to bodyweight?",
    answer:
      "For adult men, a 1.0x bodyweight bench press marks a solid intermediate milestone, while 1.3x to 1.7x bodyweight represents advanced strength. For adult women, 0.55x to 0.8x bodyweight sits in the intermediate tier and 0.8x to 1.05x bodyweight reflects advanced upper-body pressing strength.",
    category: "Standards",
  },
  {
    id: 3,
    question: "How many reps should I use to predict my bench press 1RM?",
    answer:
      "Submaximal sets of 3 to 6 clean repetitions yield the lowest prediction error. Beyond 10 repetitions, muscular endurance and cardiovascular fatigue begin to skew strength formulas.",
    category: "Testing",
  },
  {
    id: 4,
    question: "How should I warm up before a heavy bench press set?",
    answer:
      "Start with the empty barbell for 10 controlled reps to groove bar path and shoulder stability, then perform progressive jumps at roughly 50% for 5 reps, 70% for 3 reps, and 85% for 1 rep. Keeping warm-up reps low prevents fatigue before your top working set.",
    category: "Warm-Up",
  },
  {
    id: 5,
    question: "Do I need to lift at 90% 1RM to build chest strength and size?",
    answer:
      "Maximal strength responds best to heavy loads above 80% 1RM, while muscle hypertrophy occurs across a wide loading spectrum from 60% to 85% 1RM as long as sets are taken close to muscular failure.",
    category: "Training",
  },
];

const strengthStandardsRows = [
  { level: "Untrained", maleRatio: "< 0.65x BW", femaleRatio: "< 0.35x BW", notes: "Learning bar path and scapular retraction" },
  { level: "Novice", maleRatio: "0.65x to 0.99x BW", femaleRatio: "0.35x to 0.54x BW", notes: "Consistent linear progression over months" },
  { level: "Intermediate", maleRatio: "1.00x to 1.29x BW", femaleRatio: "0.55x to 0.79x BW", notes: "Structured periodization and accessory work" },
  { level: "Advanced", maleRatio: "1.30x to 1.69x BW", femaleRatio: "0.80x to 1.04x BW", notes: "Multi-year strength specialization" },
  { level: "Elite", maleRatio: "1.70x+ BW", femaleRatio: "1.05x+ BW", notes: "Competitive powerlifting territory" },
];

export default function BenchPress1RMCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "FitWay Bench Press 1RM & Strength Standards Calculator",
        applicationCategory: "SportsApplication",
        operatingSystem: "Web",
        url: "https://fitway.best/tools/bench-press-1rm-calculator",
        description:
          "Estimate your 1-rep max bench press with Epley and Brzycki formulas, compare bodyweight strength standards, and generate a custom warm-up ramp.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Epley, Brzycki, and Lombardi 1RM estimation",
          "Sex-adjusted bodyweight strength ratio classification",
          "Auto-generated 4-set plate-rounded warm-up ramp",
          "Percentage working zones for strength and hypertrophy",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: benchPressFaqs.map((faq) => ({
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
            name: "Fitness Tools",
            item: "https://fitway.best/tools",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Bench Press 1RM Calculator",
            item: "https://fitway.best/tools/bench-press-1rm-calculator",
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
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Hero Header */}
          <div className="text-center mb-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-bold uppercase tracking-wider">
              <Dumbbell className="w-3.5 h-3.5" /> Upper-Body Strength Benchmark
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Bench Press <span className="gradient-text">1RM &amp; Strength Standards</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Predict your 1-rep maximum bench press from submaximal sets, see how your lift
              compares to bodyweight standards, and get a plate-rounded warm-up ramp.
            </p>
          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-[#243447] rounded-[32px] p-6 sm:p-10 border border-white/10 shadow-2xl mb-16">
            <BenchPress1RMCalculator />
          </div>

          {/* Educational Guide */}
          <article className="space-y-12 text-gray-300 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#FF8C00]" /> Science Behind 1RM Bench Press
                Prediction
              </h2>
              <p>
                Testing a true single-repetition maximum carries higher joint stress and requires a
                spotter. Submaximal repetition testing solves this by projecting your 1RM from a
                hard set of 2 to 10 reps. Validation studies by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/16937972/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Reynolds et al. (2006, PMID: 16937972)
                  <ExternalLink className="w-3 h-3" />
                </a>
                , LeSuer et al. (1997), and Mayhew et al. (1992) show that equations such as Epley
                and Brzycki closely track true 1RM performance on the barbell bench press when
                repetitions stay at or below 10.
              </p>
              <p>
                Beyond tracking personal records, your estimated 1RM anchors daily training loads.
                Meta-analytic research by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/28834797/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Schoenfeld et al. (2017, PMID: 28834797)
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                confirms that heavier loads above 80% 1RM maximize neural strength adaptations,
                whereas moderate loads in the 65% to 80% range build muscle size efficiently with
                lower joint fatigue.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <TableProperties className="w-6 h-6 text-[#FF8C00]" /> Bench Press Bodyweight
                Strength Standards
              </h2>
              <p className="text-sm text-gray-300">
                Absolute numbers favor heavier lifters. Dividing your estimated 1RM by your
                bodyweight normalizes strength across weight classes for both men and women:
              </p>

              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-300 uppercase text-xs font-semibold border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Level</th>
                      <th className="py-3 px-4 text-[#FF8C00]">Male Ratio</th>
                      <th className="py-3 px-4 text-purple-300">Female Ratio</th>
                      <th className="py-3 px-4">Training Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium tabular-nums">
                    {strengthStandardsRows.map((row) => (
                      <tr key={row.level} className="hover:bg-white/5">
                        <td className="py-3 px-4 text-white font-bold">{row.level}</td>
                        <td className="py-3 px-4 text-[#FF8C00] whitespace-nowrap">
                          {row.maleRatio}
                        </td>
                        <td className="py-3 px-4 text-purple-300 whitespace-nowrap">
                          {row.femaleRatio}
                        </td>
                        <td className="py-3 px-4 text-gray-300">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400" /> Turning Your 1RM Into Steady
                Progress
              </h2>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="font-bold text-white text-base">Next Steps for Stronger Pressing</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Calculate 1RMs for squats, deadlifts, and overhead press on our general{" "}
                      <Link
                        href="/tools/one-rep-max-calculator"
                        className="text-[#FF8C00] underline"
                      >
                        1RM &amp; Training Zones Calculator
                      </Link>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Apply structured{" "}
                      <Link
                        href="/blog/progressive-overload-training-principle-muscle-growth"
                        className="text-[#FF8C00] underline"
                      >
                        progressive overload principles
                      </Link>{" "}
                      inside our{" "}
                      <Link
                        href="/blog/upper-lower-split-routine-hypertrophy-guide"
                        className="text-[#FF8C00] underline"
                      >
                        Upper/Lower Split Routine
                      </Link>{" "}
                      and train with our{" "}
                      <Link
                        href="/workouts/full-body-strength-workout-compound-barbell-dumbbell"
                        className="text-[#FF8C00] underline"
                      >
                        Full Body Compound Strength Workout
                      </Link>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Support recovery and connective tissue repair with daily targets from the{" "}
                      <Link
                        href="/tools/protein-intake-calculator"
                        className="text-[#FF8C00] underline"
                      >
                        Protein Intake Calculator
                      </Link>
                      .
                    </span>
                  </li>
                </ul>
              </div>
            </section>
          </article>

          {/* FAQ Section */}
          <div className="mt-16">
            <FAQSection faqs={benchPressFaqs} includeSchema={false} />
          </div>

          {/* Related Calculators */}
          <RelatedCalculators currentSlug="bench-press-1rm-calculator" />
        </div>
      </div>
    </>
  );
}
