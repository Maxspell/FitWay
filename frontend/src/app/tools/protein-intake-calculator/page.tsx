import { Metadata } from "next";
import Link from "next/link";
import { Beef, BookOpen, CheckCircle2, ExternalLink, ShieldCheck, TableProperties, Utensils } from "lucide-react";
import ProteinCalculator from "@/components/calculators/ProteinCalculator";
import RelatedCalculators from "@/components/calculators/RelatedCalculators";
import FAQSection from "@/components/sections/faq/FAQSection";

export const metadata: Metadata = {
  title: "Protein Intake Calculator: Exact Grams Per Day & Meal",
  description:
    "Calculate your exact daily protein intake in grams per day, g/kg, and per meal. Built on ISSN research for fat loss, muscle gain, and age 40+.",
  alternates: {
    canonical: "/tools/protein-intake-calculator",
  },
  openGraph: {
    title: "Protein Intake Calculator: Exact Grams Per Day & Meal | FitWay",
    description:
      "Calculate your exact daily protein intake in grams per day, g/kg, and per meal using ISSN sports nutrition research.",
    url: "/tools/protein-intake-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Protein Intake Calculator: Exact Grams Per Day & Meal | FitWay",
    description:
      "Calculate your exact daily protein target in g/day, g/lb, and per meal using ISSN research.",
  },
};

const proteinFaqs = [
  {
    id: 1,
    question: "How much protein do I need per day to build muscle?",
    answer:
      "A large meta-analysis by Morton et al. (2018) found that resistance-trained adults maximize lean muscle gains around 1.6 to 2.2 grams of protein per kilogram of body weight per day (roughly 0.73 to 1.0 grams per pound). Going slightly higher can help with satiety, though muscle growth plateaus beyond that range for most lifters.",
    category: "Muscle Gain",
  },
  {
    id: 2,
    question: "Do I need more protein when cutting body fat?",
    answer:
      "Yes. Research on energy-restricted athletes (Helms et al., 2014) shows that raising protein intake to 2.0 to 2.4 g/kg during a calorie deficit helps protect lean muscle mass while keeping hunger manageable. Higher protein also increases the thermic effect of food compared to fats and carbohydrates.",
    category: "Fat Loss",
  },
  {
    id: 3,
    question: "Why does the calculator increase protein targets for adults over 40 and 60?",
    answer:
      "As adults age, skeletal muscle develops mild anabolic resistance, meaning it requires a stronger amino acid and leucine signal to trigger the same muscle protein synthesis response. Adding 10 percent for ages 40 to 59 and 15 percent for ages 60+ helps overcome that blunted response.",
    category: "Age",
  },
  {
    id: 4,
    question: "How much protein can my body absorb in a single meal?",
    answer:
      "Your digestive tract absorbs virtually all the protein you eat, even in large meals. However, muscle protein synthesis (MPS) tends to peak at roughly 20 to 40 grams of high-quality protein per feeding (Schoenfeld and Aragon, 2018), which is why spreading intake across 3 to 5 balanced meals works well.",
    category: "Meal Timing",
  },
  {
    id: 5,
    question: "Should I calculate protein based on total weight or lean body mass?",
    answer:
      "For individuals at a normal or athletic body fat level, total body weight in kilograms works reliably. If you carry significant excess body fat, using total weight can overestimate protein needs; in that case, estimate your lean mass with our Body Fat Calculator or base intake on your goal weight.",
    category: "Calculation",
  },
  {
    id: 6,
    question: "How many grams of protein per pound of body weight do I need?",
    answer:
      "Most active adults aiming to build or maintain muscle do well at 0.73 to 1.0 grams of protein per pound of body weight per day (1.6 to 2.2 g/kg). During an aggressive calorie deficit, moving closer to 0.9 to 1.1 grams per pound helps preserve lean tissue and control hunger.",
    category: "Calculation",
  },
  {
    id: 7,
    question: "Is 200 grams of protein a day safe for healthy adults?",
    answer:
      "For healthy adults with normal kidney function, sports nutrition research reviewed by the ISSN shows high-protein diets up to 2.2 to 3.0 g/kg per day are well tolerated. If you weigh around 180 to 200 lb and train regularly, 180 to 200 grams fits inside standard hypertrophy and fat-loss ranges. Anyone with pre-existing kidney disease should follow guidance from a physician.",
    category: "Safety",
  },
];

const goalTable = [
  {
    goal: "Fat Loss (Calorie Deficit)",
    gPerKg: "2.0 to 2.4 g/kg",
    gPerLb: "0.91 to 1.09 g/lb",
    rationale: "Protects lean muscle tissue during energy restriction and supports fullness.",
  },
  {
    goal: "Maintenance & Active Health",
    gPerKg: "1.6 to 1.8 g/kg",
    gPerLb: "0.73 to 0.82 g/lb",
    rationale: "Covers daily tissue turnover, immune function, and recreational training recovery.",
  },
  {
    goal: "Muscle Gain (Hypertrophy)",
    gPerKg: "1.8 to 2.2 g/kg",
    gPerLb: "0.82 to 1.00 g/lb",
    rationale: "Supplies optimal amino acids to support progressive overload and new muscle tissue.",
  },
  {
    goal: "High-Volume Athlete",
    gPerKg: "2.2 to 2.6 g/kg",
    gPerLb: "1.00 to 1.18 g/lb",
    rationale: "Supports heavy training loads, two-a-day sessions, and rapid glycogen/tissue recovery.",
  },
];

export default function ProteinIntakeCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "FitWay Daily Protein Intake Calculator",
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        url: "https://fitway.best/tools/protein-intake-calculator",
        description:
          "Free daily protein intake calculator based on body weight, training goal, age-adjusted muscle protein synthesis, and meal frequency.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "ISSN evidence-based protein targets in g/day, g/kg, and g/lb",
          "Age-adjusted anabolic resistance scaling (40-59 and 60+)",
          "4 goal modes: Fat Loss, Maintenance, Muscle Gain, Athlete",
          "Per-meal protein distribution bars scaled against the 40g leucine benchmark",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: proteinFaqs.map((faq) => ({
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
            name: "Daily Protein Intake Calculator",
            item: "https://fitway.best/tools/protein-intake-calculator",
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
              <Beef className="w-3.5 h-3.5" aria-hidden="true" /> ISSN Sports Nutrition Standards
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Daily Protein Intake <span className="gradient-text">Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Calculate your exact daily protein target in grams, see your g/kg and g/lb ratios, and split your intake across meals to maximize muscle protein synthesis.
            </p>
          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-[#243447] rounded-[32px] p-6 sm:p-10 border border-white/10 shadow-2xl mb-16">
            <ProteinCalculator />
          </div>

          {/* Deep Educational Guide Section (max-w-4xl) */}
          <article className="max-w-4xl mx-auto space-y-12 text-gray-300 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> Why Standard RDA Protein Numbers Fall Short for Lifters
              </h2>
              <p>
                The general Recommended Dietary Allowance (RDA) for protein is 0.8 grams per kilogram of body weight. That figure was designed to prevent clinical deficiency in sedentary adults, not to support resistance training, fat loss, or athletic recovery.
              </p>
              <p>
                Modern sports nutrition research paints a much clearer picture. A comprehensive meta-analysis by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/28698222/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Morton et al. (2018)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                analyzing 49 resistance training studies found that protein intakes around 1.6 to 2.2 g/kg per day produced the strongest gains in fat-free mass. Similarly, the International Society of Sports Nutrition position stand by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/28642676/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Jäger et al. (2017)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                recommends 1.4 to 2.0 g/kg for exercising individuals, rising above 2.0 g/kg during energy restriction.
              </p>
            </section>

            {/* Goal Comparison Table */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <TableProperties className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> Daily Protein Targets by Goal
              </h2>
              <p className="text-sm text-gray-300">
                Your optimal protein target shifts depending on whether you are in a calorie deficit, eating at maintenance, or pushing training volume. Notably,{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/24092765/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Helms et al. (2014)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                demonstrated that lean athletes cutting body fat benefit from higher relative protein to spare muscle.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-300 uppercase text-xs font-semibold border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Training Goal</th>
                      <th className="py-3 px-4 text-[#FF8C00]">Grams / kg</th>
                      <th className="py-3 px-4 text-emerald-300">Grams / lb</th>
                      <th className="py-3 px-4">Why It Works</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium">
                    {goalTable.map((row) => (
                      <tr key={row.goal} className="hover:bg-white/5">
                        <td className="py-3 px-4 text-white font-bold">{row.goal}</td>
                        <td className="py-3 px-4 text-gray-200 tabular-nums whitespace-nowrap">{row.gPerKg}</td>
                        <td className="py-3 px-4 text-gray-200 tabular-nums whitespace-nowrap">{row.gPerLb}</td>
                        <td className="py-3 px-4 text-gray-300">{row.rationale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Per-Meal Distribution & Age */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <Utensils className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> Per-Meal Distribution &amp; the 40g MPS Benchmark
              </h2>
              <p>
                Total daily protein is the most important variable, yet meal distribution still plays a supportive role. Research by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/29497353/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                >
                  Schoenfeld and Aragon (2018)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                indicates that aiming for roughly 0.4 g/kg per meal across four meals (about 25 to 40 grams per feeding for most people) reliably saturates muscle protein synthesis without leaving long fasting gaps.
              </p>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" /> Practical Ways to Hit Your Target
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Anchor breakfast with 30 to 40 grams of protein (eggs plus Greek yogurt, or a whey/soy shake) instead of saving all protein for dinner.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Prioritize leucine-rich whole foods such as chicken breast, lean beef, fish, eggs, cottage cheese, tofu, tempeh, and dairy.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Next Steps */}
            <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#243447] to-[#1B2B3B] border border-white/10 space-y-4">
              <h2 className="text-2xl font-bold text-white">Build Your Full Nutrition Plan</h2>
              <p className="text-gray-300">
                Pair your daily protein number with accurate calorie and macro targets:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-sm">Balance Carbs, Fats &amp; Calories</h3>
                  <p className="text-xs text-gray-300">
                    Calculate your total energy needs with the{" "}
                    <Link href="/tools/calorie-calculator" className="text-[#FF8C00] underline">
                      Daily Calorie Calculator
                    </Link>{" "}
                    and split your intake using the{" "}
                    <Link href="/tools/macro-calculator" className="text-[#FF8C00] underline">
                      Macro Calculator
                    </Link>
                    .
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-sm">Refine Lean Mass &amp; Reading</h3>
                  <p className="text-xs text-gray-300">
                    Check your lean mass with the{" "}
                    <Link href="/tools/body-fat-calculator" className="text-[#FF8C00] underline">
                      Body Fat Calculator
                    </Link>{" "}
                    or{" "}
                    <Link href="/tools/ideal-weight-calculator" className="text-[#FF8C00] underline">
                      Ideal Body Weight Calculator
                    </Link>
                    , and read our{" "}
                    <Link href="/blog/calorie-deficit-how-to-calculate" className="text-[#FF8C00] underline">
                      calorie deficit formula guide
                    </Link>
                    ,{" "}
                    <Link href="/blog/how-much-protein-build-muscle" className="text-[#FF8C00] underline">
                      how much protein you need to build muscle
                    </Link>{" "}
                    plus our{" "}
                    <Link href="/blog/creatine-benefits-dosage-who-should-take" className="text-[#FF8C00] underline">
                      creatine benefits and 3–5g dosage guide
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>
          </article>

          {/* Dedicated FAQ Section */}
          <div className="max-w-4xl mx-auto mt-16">
            <FAQSection faqs={proteinFaqs} includeSchema={false} />
          </div>

          {/* Related Calculators Grid */}
          <RelatedCalculators currentSlug="protein-intake-calculator" />
        </div>
      </div>
    </>
  );
}
