import { Metadata } from "next";
import Link from "next/link";
import {
  Flame,
  BookOpen,
  TableProperties,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import CalorieDeficitCalculator from "@/components/calculators/CalorieDeficitCalculator";
import RelatedCalculators from "@/components/calculators/RelatedCalculators";
import FAQSection from "@/components/sections/faq/FAQSection";

export const metadata: Metadata = {
  title: "Calorie Deficit & Weight Loss Timeline Calculator",
  description:
    "Calculate your daily calorie deficit and target goal date based on weight, pace, and Mifflin-St Jeor TDEE with built-in safe minimum calorie floors.",
  alternates: {
    canonical: "/tools/calorie-deficit-calculator",
  },
  openGraph: {
    title: "Calorie Deficit & Weight Loss Timeline Calculator | FitWay",
    description:
      "Calculate your daily calorie deficit and projected goal date using the Mifflin-St Jeor equation and clinical safety floors.",
    url: "/tools/calorie-deficit-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calorie Deficit & Weight Loss Timeline Calculator | FitWay",
    description:
      "Project your daily calorie target and weight loss timeline with Mifflin-St Jeor TDEE.",
  },
};

const calorieDeficitFaqs = [
  {
    id: 1,
    question: "How large should my daily calorie deficit be for fat loss?",
    answer:
      "For most adults, a daily deficit of 300 to 550 kcal below maintenance TDEE produces roughly 0.3 to 0.5 kg (0.7 to 1.1 lbs) of fat loss per week. This moderate range preserves lean muscle tissue, keeps training energy steady, and avoids severe hunger rebound.",
    category: "Deficit",
  },
  {
    id: 2,
    question: "Why does the calculator enforce a 1,200 or 1,500 kcal minimum floor?",
    answer:
      "Clinical nutrition guidelines set 1,200 kcal/day for women and 1,500 kcal/day for men as practical lower bounds for unsupervised dieting. Dropping below these thresholds makes it difficult to meet essential protein, fatty acid, and micronutrient needs without medical supervision.",
    category: "Safety",
  },
  {
    id: 3,
    question: "Why is my weight loss timeline an estimate rather than a linear guarantee?",
    answer:
      "Body weight does not drop in a straight line. As you lose mass, your Total Daily Energy Expenditure decreases slightly, and metabolic adaptation reduces non-exercise movement. Water retention from training, sodium, and glycogen shifts also causes short-term scale fluctuations.",
    category: "Timeline",
  },
  {
    id: 4,
    question: "Why did my scale weight go up during my first week in a calorie deficit?",
    answer:
      "Starting a new training block or changing carbohydrate and fiber intake can temporarily pull water into muscle tissue and the digestive tract. A small bump on the scale during week one reflects fluid shifts rather than fat gain, provided your calorie tracking is accurate.",
    category: "Progress",
  },
  {
    id: 5,
    question: "How much protein should I eat while in a calorie deficit?",
    answer:
      "Resistance-trained individuals in an energy deficit benefit from 1.8 to 2.4 grams of protein per kilogram of body weight per day. Higher protein intake protects skeletal muscle mass and increases meal satiety when total calories are restricted.",
    category: "Nutrition",
  },
];

const paceComparisonRows = [
  {
    pace: "0.25 kg/wk (0.5 lbs/wk)",
    deficit: "~275 kcal/day",
    retention: "Very High",
    adherence: "Easy",
    bestFor: "Lean lifters, body recomposition, long cuts",
  },
  {
    pace: "0.50 kg/wk (1.0 lb/wk)",
    deficit: "~550 kcal/day",
    retention: "High",
    adherence: "Moderate",
    bestFor: "Most adults aiming for steady fat loss",
  },
  {
    pace: "0.75 kg/wk (1.5 lbs/wk)",
    deficit: "~825 kcal/day",
    retention: "Moderate",
    adherence: "Challenging",
    bestFor: "Short mini-cuts or higher starting body fat",
  },
];

export default function CalorieDeficitCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "FitWay Calorie Deficit & Weight Loss Timeline Calculator",
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        url: "https://fitway.best/tools/calorie-deficit-calculator",
        description:
          "Calculate your daily calorie deficit and target goal date based on weight, pace, and Mifflin-St Jeor TDEE with built-in safe minimum calorie floors.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Mifflin-St Jeor BMR and TDEE calculation",
          "Metric and Imperial unit auto-conversion",
          "Projected target goal date and total weeks",
          "Safe minimum calorie floor protection (1,200 women / 1,500 men)",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: calorieDeficitFaqs.map((faq) => ({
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
            name: "Calorie Deficit Calculator",
            item: "https://fitway.best/tools/calorie-deficit-calculator",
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF8C00]/10 border border-[#FF8C00]/20 text-[#FF8C00] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" /> Fat Loss Timeline Planner
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Calorie Deficit &amp;{" "}
              <span className="gradient-text">Weight Loss Timeline Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Set a realistic daily calorie target, check your projected goal date, and stay above
              clinical minimum intake floors using the Mifflin-St Jeor equation.
            </p>
          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-[#243447] rounded-[32px] p-6 sm:p-10 border border-white/10 shadow-2xl mb-16">
            <CalorieDeficitCalculator />
          </div>

          {/* Educational Guide */}
          <article className="space-y-12 text-gray-300 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#FF8C00]" /> How Calorie Deficits Drive Fat Loss
              </h2>
              <p>
                Body fat loss happens when average daily energy intake stays below Total Daily
                Energy Expenditure (TDEE) over weeks. This calculator estimates your resting
                metabolism with the Mifflin-St Jeor equation (
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/2305711/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Mifflin et al., 1990, PMID: 2305711
                  <ExternalLink className="w-3 h-3" />
                </a>
                ), multiplies it by your physical activity level, and subtracts the daily energy
                gap required for your chosen weekly pace.
              </p>
              <p>
                One kilogram of human adipose tissue stores roughly 7,700 kcal of energy, though
                long-term weight change slows gradually as body mass drops. Research by{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/21872751/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Hall et al. (2011, PMID: 21872751)
                  <ExternalLink className="w-3 h-3" />
                </a>{" "}
                shows that older static rules overestimate total weight loss over multi-month
                periods because resting expenditure and movement adapt as you get lighter.
                Recalculating your TDEE every 4 to 6 weeks keeps your timeline accurate.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <TableProperties className="w-6 h-6 text-[#FF8C00]" /> Weekly Pace Comparison
              </h2>
              <p className="text-sm text-gray-300">
                Faster weight loss is not always better. A controlled study in athletes (
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/21558571/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Garthe et al., 2011, PMID: 21558571
                  <ExternalLink className="w-3 h-3" />
                </a>
                ) found that a slower weekly loss rate preserved lean body mass and strength far
                better than an aggressive energy cut.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-300 uppercase text-xs font-semibold border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Weekly Pace</th>
                      <th className="py-3 px-4 text-[#FF8C00]">Daily Deficit</th>
                      <th className="py-3 px-4">Muscle Retention</th>
                      <th className="py-3 px-4">Adherence</th>
                      <th className="py-3 px-4">Best For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium tabular-nums">
                    {paceComparisonRows.map((row) => (
                      <tr key={row.pace} className="hover:bg-white/5">
                        <td className="py-3 px-4 text-white font-bold whitespace-nowrap">
                          {row.pace}
                        </td>
                        <td className="py-3 px-4 text-[#FF8C00] whitespace-nowrap">
                          {row.deficit}
                        </td>
                        <td className="py-3 px-4 text-emerald-300">{row.retention}</td>
                        <td className="py-3 px-4 text-gray-200">{row.adherence}</td>
                        <td className="py-3 px-4 text-gray-300">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400" /> Protecting Muscle and
                Metabolism
              </h2>
              <p>
                Prolonged energy restriction triggers metabolic adaptation, including lower leptin,
                reduced spontaneous daily movement, and higher hunger signals (
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/24571926/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8C00] underline inline-flex items-center gap-1"
                >
                  Trexler et al., 2014, PMID: 24571926
                  <ExternalLink className="w-3 h-3" />
                </a>
                ). Combining resistance training with adequate protein helps direct weight loss
                toward body fat rather than lean tissue.
              </p>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="font-bold text-white text-base">Practical Deficit Guidelines</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Keep protein high using our{" "}
                      <Link
                        href="/tools/protein-intake-calculator"
                        className="text-[#FF8C00] underline"
                      >
                        Protein Intake Calculator
                      </Link>{" "}
                      and read{" "}
                      <Link
                        href="/blog/lose-weight-without-losing-muscle"
                        className="text-[#FF8C00] underline"
                      >
                        how to lose weight without losing muscle
                      </Link>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Track 7-day rolling averages rather than single-day weigh-ins. Learn why early
                      fluctuations happen in{" "}
                      <Link
                        href="/blog/gain-weight-first-week-calorie-deficit"
                        className="text-[#FF8C00] underline"
                      >
                        why you might gain weight in week one of a deficit
                      </Link>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                    <span>
                      Compare your baseline energy needs on our{" "}
                      <Link href="/tools/calorie-calculator" className="text-[#FF8C00] underline">
                        Daily Calorie &amp; TDEE Calculator
                      </Link>
                      , estimate composition with the{" "}
                      <Link href="/tools/body-fat-calculator" className="text-[#FF8C00] underline">
                        Body Fat Calculator
                      </Link>
                      , set a realistic target with the{" "}
                      <Link
                        href="/tools/ideal-weight-calculator"
                        className="text-[#FF8C00] underline"
                      >
                        Ideal Body Weight Calculator
                      </Link>
                      , or review our full{" "}
                      <Link
                        href="/blog/calorie-deficit-how-to-calculate"
                        className="text-[#FF8C00] underline"
                      >
                        calorie deficit guide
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
            <FAQSection faqs={calorieDeficitFaqs} includeSchema={false} />
          </div>

          {/* Related Calculators */}
          <RelatedCalculators currentSlug="calorie-deficit-calculator" />
        </div>
      </div>
    </>
  );
}
