import { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp,
  BookOpen,
  TableProperties,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import LeanBulkCalculator from "@/components/calculators/LeanBulkCalculator";
import RelatedCalculators from "@/components/calculators/RelatedCalculators";
import FAQSection from "@/components/sections/faq/FAQSection";

export const metadata: Metadata = {
  title: "Lean Bulk Calorie Calculator — Clean Muscle Surplus",
  description:
    "Calculate your optimal lean bulk calorie surplus, monthly weight gain target, and protein intake by training experience to build muscle with minimal fat.",
  alternates: {
    canonical: "/tools/lean-bulk-calorie-calculator",
  },
  openGraph: {
    title: "Lean Bulk Calorie Calculator — Clean Muscle Surplus | FitWay",
    description:
      "Find your ideal lean bulk calorie target, monthly weight gain pace, and macro split based on training experience.",
    url: "/tools/lean-bulk-calorie-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lean Bulk Calorie Calculator | FitWay",
    description:
      "Calculate your clean muscle surplus, monthly gain rate, and protein targets.",
  },
};

const leanBulkFaqs = [
  {
    id: 1,
    question: "How big of a calorie surplus do I need for a lean bulk?",
    answer:
      "Most lifters build muscle near their maximum physiological rate with a 7% to 10% surplus above maintenance TDEE, which equals roughly 150 to 300 extra calories per day. Larger surpluses rarely speed up muscle protein synthesis and mainly add body fat.",
    category: "Surplus",
  },
  {
    id: 2,
    question: "How much weight should I gain per month on a lean bulk?",
    answer:
      "Beginners with under a year of structured lifting can target 1.0% to 1.5% of body weight per month. Intermediate lifters (1 to 3 years) should aim for 0.5% to 1.0% per month, while advanced lifters (3+ years) should keep gains around 0.25% to 0.5% per month.",
    category: "Rate of Gain",
  },
  {
    id: 3,
    question: "How much protein should I eat during a muscle-building surplus?",
    answer:
      "While in a calorie surplus, 1.8 to 2.2 grams of protein per kilogram of body weight daily maximizes hypertrophy. Because carbohydrates and fats spare protein from being burned for fuel, you do not need as high a protein target as during an aggressive cut.",
    category: "Macros",
  },
  {
    id: 4,
    question: "Should I pick the +7% Conservative or +10% Standard surplus?",
    answer:
      "Choose the +7% Conservative tier if you are an intermediate or advanced lifter, gain fat easily, or want to stay lean year-round. Choose the +10% Standard tier if you are a beginner, have a high non-exercise activity level, or struggle to gain weight.",
    category: "Strategy",
  },
  {
    id: 5,
    question: "What if the scale does not move after two weeks in a surplus?",
    answer:
      "Non-exercise activity thermogenesis (NEAT) often increases unconsciously when you eat more food. If your 14-day rolling average weight stays flat and gym performance stalls, add 100 to 150 kcal per day from carbohydrates or fats.",
    category: "Troubleshooting",
  },
];

const gainRateRows = [
  {
    experience: "Beginner (<1 yr)",
    pctPerMonth: "1.0% to 1.5% BW/mo",
    example75kg: "0.75 to 1.13 kg/mo",
    surplus: "+10% (+250 to 350 kcal)",
    fatRisk: "Low with progressive training",
  },
  {
    experience: "Intermediate (1 to 3 yrs)",
    pctPerMonth: "0.5% to 1.0% BW/mo",
    example75kg: "0.38 to 0.75 kg/mo",
    surplus: "+7% to +10% (+175 to 275 kcal)",
    fatRisk: "Low to Moderate",
  },
  {
    experience: "Advanced (3+ yrs)",
    pctPerMonth: "0.25% to 0.5% BW/mo",
    example75kg: "0.19 to 0.38 kg/mo",
    surplus: "+5% to +7% (+125 to 200 kcal)",
    fatRisk: "High if overfed",
  },
];

export default function LeanBulkCalorieCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "FitWay Lean Bulk Calorie Calculator",
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        url: "https://fitway.best/tools/lean-bulk-calorie-calculator",
        description:
          "Calculate your optimal lean bulk calorie surplus, monthly weight gain target, and protein intake by training experience to build muscle with minimal fat.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Conservative (+7%) and Standard (+10%) surplus tiers",
          "Experience-calibrated monthly weight gain targets",
          "Surplus macro split (Protein 2.0 g/kg, Fat 25%, Carbs remainder)",
          "Metric and Imperial unit conversion",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: leanBulkFaqs.map((faq) => ({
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
            name: "Lean Bulk Calorie Calculator",
            item: "https://fitway.best/tools/lean-bulk-calorie-calculator",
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" /> Clean Hypertrophy Surplus
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Lean Bulk <span className="gradient-text">Calorie Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Dial in a controlled muscle-building surplus, set realistic monthly weight gain
              targets for your training age, and balance protein, fats, and carbs.
            </p>
          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-[#243447] rounded-[32px] p-6 sm:p-10 border border-white/10 shadow-2xl mb-16">
            <LeanBulkCalculator />
          </div>

          {/* Educational Guide */}
          <article className="space-y-12 text-gray-300 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#FF8C00]" /> Why Small Surpluses Beat Dirty
                Bulking
              </h2>
              <p>
                Building new skeletal muscle requires an energy-positive environment alongside
                mechanical tension, yet muscle tissue grows slowly. A clinical review by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/31482093/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Slater et al. (2019, PMID: 31482093)
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                highlighted that an excessive surplus overflows into adipose tissue once muscle
                protein synthesis hits its ceiling.
              </p>
              <p>
                A randomized trial by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/37914977/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Helms et al. (2023, PMID: 37914977)
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                compared smaller and larger energy surpluses in resistance-trained lifters and found
                similar strength and muscle thickness gains across groups, while larger surpluses
                produced noticeably higher skinfold fat accumulation. Sports nutrition guidelines by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/31247944/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Iraki et al. (2019, PMID: 31247944)
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                and Aragon &amp; Schoenfeld (2020) similarly recommend modest surpluses tailored to
                training experience.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <TableProperties className="w-6 h-6 text-[#FF8C00]" /> Monthly Weight Gain Rate by
                Training Experience
              </h2>
              <p className="text-sm text-gray-300">
                As your lifting age increases, your annual potential for lean tissue gain narrows.
                Match your monthly scale target to your experience tier:
              </p>

              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-300 uppercase text-xs font-semibold border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Experience</th>
                      <th className="py-3 px-4 text-[#FF8C00]">Monthly Target</th>
                      <th className="py-3 px-4">Example (75 kg Lifter)</th>
                      <th className="py-3 px-4">Surplus</th>
                      <th className="py-3 px-4">Fat Gain Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium tabular-nums">
                    {gainRateRows.map((row) => (
                      <tr key={row.experience} className="hover:bg-white/5">
                        <td className="py-3 px-4 text-white font-bold whitespace-nowrap">
                          {row.experience}
                        </td>
                        <td className="py-3 px-4 text-[#FF8C00] whitespace-nowrap">
                          {row.pctPerMonth}
                        </td>
                        <td className="py-3 px-4 text-gray-200 whitespace-nowrap">
                          {row.example75kg}
                        </td>
                        <td className="py-3 px-4 text-emerald-300 whitespace-nowrap">
                          {row.surplus}
                        </td>
                        <td className="py-3 px-4 text-gray-300">{row.fatRisk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400" /> Structuring Your Training and
                Macros
              </h2>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="font-bold text-white text-base">Clean Bulk Checklist</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Verify your maintenance baseline on our{" "}
                      <Link href="/tools/calorie-calculator" className="text-[#FF8C00] underline">
                        Daily Calorie &amp; TDEE Calculator
                      </Link>{" "}
                      and customize meal ratios with the{" "}
                      <Link href="/tools/macro-calculator" className="text-[#FF8C00] underline">
                        Macro Splitter
                      </Link>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Dial in daily protein using the{" "}
                      <Link
                        href="/tools/protein-intake-calculator"
                        className="text-[#FF8C00] underline"
                      >
                        Protein Intake Calculator
                      </Link>{" "}
                      and read{" "}
                      <Link
                        href="/blog/how-much-protein-build-muscle"
                        className="text-[#FF8C00] underline"
                      >
                        how much protein you need to build muscle
                      </Link>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Pair your surplus with high-volume progressive training from our{" "}
                      <Link
                        href="/blog/hypertrophy-training-guide-building-muscle-size"
                        className="text-[#FF8C00] underline"
                      >
                        Hypertrophy Training Guide
                      </Link>{" "}
                      or{" "}
                      <Link
                        href="/blog/upper-lower-split-routine-hypertrophy-guide"
                        className="text-[#FF8C00] underline"
                      >
                        Upper/Lower Split Routine
                      </Link>
                      , and anchor long-term weight goals with the{" "}
                      <Link
                        href="/tools/ideal-weight-calculator"
                        className="text-[#FF8C00] underline"
                      >
                        Ideal Body Weight Calculator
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
            <FAQSection faqs={leanBulkFaqs} includeSchema={false} />
          </div>

          {/* Related Calculators */}
          <RelatedCalculators currentSlug="lean-bulk-calorie-calculator" />
        </div>
      </div>
    </>
  );
}
