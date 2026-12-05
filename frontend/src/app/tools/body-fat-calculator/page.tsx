import { Metadata } from "next";
import Link from "next/link";
import { Activity, BookOpen, CheckCircle2, ExternalLink, Ruler, ShieldCheck, TableProperties } from "lucide-react";
import BodyFatCalculator from "@/components/calculators/BodyFatCalculator";
import RelatedCalculators from "@/components/calculators/RelatedCalculators";
import FAQSection from "@/components/sections/faq/FAQSection";

export const metadata: Metadata = {
  title: "Body Fat Percentage Calculator — U.S. Navy & BMI",
  description:
    "Calculate your body fat percentage, fat mass, and lean body mass using the U.S. Navy circumference formula and ACE fitness categories. Free and instant.",
  alternates: {
    canonical: "/tools/body-fat-calculator",
  },
  openGraph: {
    title: "Body Fat Percentage Calculator — U.S. Navy & BMI | FitWay",
    description:
      "Estimate your body fat percentage, lean body mass, and ACE fitness category using the U.S. Navy tape method and Deurenberg BMI equation.",
    url: "/tools/body-fat-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Body Fat Percentage Calculator — U.S. Navy & BMI | FitWay",
    description:
      "Calculate your body fat percentage, fat mass, and lean body mass using the U.S. Navy formula.",
  },
};

const bodyFatFaqs = [
  {
    id: 1,
    question: "How accurate is the U.S. Navy body fat percentage formula?",
    answer:
      "Research from the Naval Health Research Center shows that the U.S. Navy circumference equation estimates body fat within roughly 3 to 4 percentage points of underwater weighing and DEXA scans for most adults. Consistency in tape tension and measurement timing matters more than chasing a single lab reading.",
    category: "Accuracy",
  },
  {
    id: 2,
    question: "Where should I measure my waist, neck, and hips for the Navy method?",
    answer:
      "Measure your neck just below the larynx (Adam's apple) with the tape sloping slightly downward in front. Men should measure the waist horizontally at the level of the navel, while women should measure at the narrowest point of the natural waist and measure hips around the widest protrusion of the glutes.",
    category: "Measurement",
  },
  {
    id: 3,
    question: "Why does the calculator offer both the U.S. Navy method and a BMI estimate?",
    answer:
      "The U.S. Navy formula uses body circumferences, which helps distinguish between a muscular frame and excess abdominal fat. The Deurenberg BMI formula is useful when you do not have a measuring tape handy, though it can overestimate body fat in strength athletes who carry extra muscle mass.",
    category: "Formulas",
  },
  {
    id: 4,
    question: "What is a healthy body fat percentage for men and women?",
    answer:
      "According to the American Council on Exercise (ACE), the Fitness category is 14 to 17 percent for men and 21 to 24 percent for women. The Average healthy range extends up to 24 percent for men and 31 percent for women, while essential fat minimums are 2 to 5 percent for men and 10 to 13 percent for women.",
    category: "Norms",
  },
  {
    id: 5,
    question: "How can I lower my body fat percentage without losing muscle?",
    answer:
      "Pair a moderate daily calorie deficit of 300 to 500 kcal with progressive resistance training 3 to 4 times per week and high protein intake (1.8 to 2.2 grams per kilogram of body weight). Tracking waist circumference alongside scale weight confirms that weight loss is coming from fat tissue rather than lean muscle.",
    category: "Fat Loss",
  },
];

const aceNormsTable = [
  { category: "Essential Fat", women: "10% to 13%", men: "2% to 5%", notes: "Minimum physiological fat required for hormone and organ function" },
  { category: "Athletes", women: "14% to 20%", men: "6% to 13%", notes: "Typical of competitive endurance runners, cyclists, and physique athletes" },
  { category: "Fitness", women: "21% to 24%", men: "14% to 17%", notes: "Lean, athletic appearance with visible muscle definition" },
  { category: "Average", women: "25% to 31%", men: "18% to 24%", notes: "General healthy adult range associated with low metabolic risk" },
  { category: "Obese", women: "32%+", men: "25%+", notes: "Elevated cardiometabolic risk; gradual fat loss recommended" },
];

export default function BodyFatCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "FitWay Body Fat Percentage Calculator",
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        url: "https://fitway.best/tools/body-fat-calculator",
        description:
          "Free online body fat percentage calculator using the U.S. Navy circumference formula and Deurenberg BMI equation with ACE fitness categories and lean body mass breakdown.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "U.S. Navy circumference body fat calculation",
          "Deurenberg 1991 BMI-based body fat estimate",
          "Lean body mass and fat mass split in kg and lbs",
          "ACE fitness category spectrum bar",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: bodyFatFaqs.map((faq) => ({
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
            name: "Body Fat Calculator",
            item: "https://fitway.best/tools/body-fat-calculator",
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
              <Ruler className="w-3.5 h-3.5" aria-hidden="true" /> Body Composition Analysis
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Body Fat Percentage <span className="gradient-text">Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Estimate your body fat percentage, fat mass, and lean body mass in seconds using the U.S. Navy tape method or the Deurenberg BMI equation.
            </p>
          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-[#243447] rounded-[32px] p-6 sm:p-10 border border-white/10 shadow-2xl mb-16">
            <BodyFatCalculator />
          </div>

          {/* Deep Educational Guide Section (max-w-4xl) */}
          <article className="max-w-4xl mx-auto space-y-12 text-gray-300 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> Why Body Fat Percentage Beats Scale Weight Alone
              </h2>
              <p>
                A standard bathroom scale measures total mass, not body composition. Two people at the exact same height and weight can have completely different metabolic profiles depending on how much of that weight is skeletal muscle versus adipose tissue. If you want to track real physique progress, body fat percentage gives you a much clearer signal than weight or{" "}
                <Link href="/tools/bmi-calculator" className="text-[#FF8C00] underline hover:text-[#ff9d26]">
                  BMI
                </Link>{" "}
                on its own.
              </p>
              <p>
                Tracking lean body mass alongside fat mass also prevents the most common dieting mistake: losing muscle tissue during an aggressive cut. When your waist measurement shrinks while your strength stays steady, you know your nutrition and training are preserving lean tissue.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <Activity className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> The Science Behind Both Formulas
              </h2>
              <p>
                This calculator lets you switch between two validated estimation methods depending on whether you have a soft measuring tape nearby:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-base">1. U.S. Navy Circumference Method (1984)</h3>
                  <p className="text-sm text-gray-300">
                    Developed by Hodgdon and Beckett at the Naval Health Research Center in 1984, the Navy equation compares waist (and hip for women) against neck circumference and height. Because abdominal girth tracks closely with visceral and subcutaneous fat, it avoids misclassifying muscular lifters as overweight.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-base">2. Deurenberg BMI Formula (1991)</h3>
                  <p className="text-sm text-gray-300">
                    Published by{" "}
                    <a
                      href="https://pubmed.ncbi.nlm.nih.gov/2043597/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                    >
                      Deurenberg et al. (1991)
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    , this model estimates body fat from BMI, age, and sex. Subsequent validation work by{" "}
                    <a
                      href="https://pubmed.ncbi.nlm.nih.gov/10966886/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF8C00] underline inline-flex items-center gap-1 hover:text-[#ff9d26]"
                    >
                      Gallagher et al. (2000)
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>{" "}
                    confirmed that age and sex strongly shift body fat percentage at any given BMI.
                  </p>
                </div>
              </div>
            </section>

            {/* ACE Category Comparison Table */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <TableProperties className="w-6 h-6 text-[#FF8C00]" aria-hidden="true" /> ACE Body Fat Percentage Categories
              </h2>
              <p className="text-sm text-gray-300">
                The American Council on Exercise (ACE) groups adult body fat into five standard tiers. Women naturally carry higher essential and storage fat for reproductive and hormonal health.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-300 uppercase text-xs font-semibold border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4 text-purple-300">Women</th>
                      <th className="py-3 px-4 text-[#FF8C00]">Men</th>
                      <th className="py-3 px-4">Practical Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium">
                    {aceNormsTable.map((row) => (
                      <tr key={row.category} className="hover:bg-white/5">
                        <td className="py-3 px-4 text-white font-bold">{row.category}</td>
                        <td className="py-3 px-4 text-gray-200 tabular-nums whitespace-nowrap">{row.women}</td>
                        <td className="py-3 px-4 text-gray-200 tabular-nums whitespace-nowrap">{row.men}</td>
                        <td className="py-3 px-4 text-gray-300">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-emerald-400" aria-hidden="true" /> How to Get Reliable Tape Measurements
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Measure in the morning before eating or drinking, after using the bathroom, so hydration and food volume do not skew your waist reading.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Keep the tape flat against your skin without compressing soft tissue, and stand relaxed without sucking in your stomach.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Take each circumference twice and average the numbers. Repeat every 2 to 4 weeks rather than daily to observe real trends.</span>
                </li>
              </ul>
            </section>

            {/* Next Steps */}
            <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#243447] to-[#1B2B3B] border border-white/10 space-y-4">
              <h2 className="text-2xl font-bold text-white">Turn Your Body Fat Reading Into an Action Plan</h2>
              <p className="text-gray-300">
                Once you know your lean body mass and fat mass, pair that baseline with the right calorie and training targets:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-sm">Set Your Calorie &amp; Weight Targets</h3>
                  <p className="text-xs text-gray-300">
                    Calculate maintenance and fat loss calories with our{" "}
                    <Link href="/tools/calorie-calculator" className="text-[#FF8C00] underline">
                      Daily Calorie Calculator
                    </Link>{" "}
                    or check clinical targets with the{" "}
                    <Link href="/tools/ideal-weight-calculator" className="text-[#FF8C00] underline">
                      Ideal Weight Calculator
                    </Link>
                    .
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <h3 className="font-bold text-white text-sm">Evidence-Based Fat Loss Guides</h3>
                  <p className="text-xs text-gray-300">
                    Read our guides on how to{" "}
                    <Link href="/blog/lose-weight-without-losing-muscle" className="text-[#FF8C00] underline">
                      lose weight without losing muscle
                    </Link>{" "}
                    and{" "}
                    <Link href="/blog/lose-belly-fat-what-actually-works" className="text-[#FF8C00] underline">
                      lose belly fat based on clinical research
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>
          </article>

          {/* Dedicated FAQ Section */}
          <div className="max-w-4xl mx-auto mt-16">
            <FAQSection faqs={bodyFatFaqs} includeSchema={false} />
          </div>

          {/* Related Calculators Grid */}
          <RelatedCalculators currentSlug="body-fat-calculator" />
        </div>
      </div>
    </>
  );
}
