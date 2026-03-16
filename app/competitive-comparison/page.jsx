"use client";
import Section from "../../components/Section";
import LogosRow from "../../components/LogosRow";
import AwardChips from "../../components/AwardChips";
import Link from "next/link";
import AnalyticsCTA from "../../components/AnalyticsCTA";
import { Star } from "lucide-react";

export default function Home() {
  const companies = [
    { name: "CarbonAnalytics", ratings: [2.5, 2.5, 2, 1] },
    { name: "CO2Analytics", ratings: [2, 2, 3, 2] },
    { name: "Ofload", ratings: [2, 2, 3, 1] },
    { name: "Kilovox", ratings: [3, 3, 3, 3] },
  ];

  const categories = [
    "Real-time Tracking",
    "Compliance Coverage",
    "Carbon Credit Gen.",
    "Predictive Capabilities",
  ];

 function StarRating({
  rating,
  color,
}) {
  const stars = [1, 2, 3];
  return (
    <div className="flex justify-center space-x-1">
      {stars.map((n) => {
        const fillPercent =
          rating >= n ? 100 : rating >= n - 0.5 ? 50 : 0;
        return (
          <div key={n} className="relative w-4 h-4">
            <Star className="absolute text-gray-600 w-4 h-4" />
            <div
              className="absolute top-0 left-0 h-full overflow-hidden"
              style={{ width: `${fillPercent}%` }}
            >
              <Star className={`${color} w-4 h-4`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

  function ComparisonTable() {
    return (
     <div className="w-full max-w-5xl">
        <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-800">
          <table className="min-w-full text-sm bg-gray-900 rounded-2xl">
            <thead className="bg-gray-800 text-gray-300 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Company</th>
                {categories.map((category) => (
                  <th key={category} className="px-6 py-4 text-center">
                    {category}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr
                  key={company.name}
                  className="border-t border-gray-800 hover:bg-gray-850 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold text-gray-200">
                    {company.name}
                  </td>
                  {company.ratings.map((rating, i) => (
                    <td key={i} className="px-6 py-4 text-center">
                      <StarRating
                        rating={rating}
                        color={
                          company.name === "Kilovox"
                            ? "text-green-400 fill-green-400"
                            : "text-yellow-400 fill-yellow-400"
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <main>
      {/* Futuristic gradient hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 h-[120vh] w-[120vw] rounded-full blur-3xl opacity-20 bg-gradient-to-br from-cyan-500 to-emerald-500" />
          <div className="absolute bottom-[-30%] right-[-20%] h-[70vh] w-[70vw] rounded-full blur-3xl opacity-10 bg-gradient-to-tr from-emerald-500 to-cyan-500" />
        </div>
        <Section className="pt-20 pb-12">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
              Competitive Landscape{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400">
                Analysis
              </span>
            </h1>
            <p className="max-w-2xl text-white/80 text-lg">
              Kilovox differentiates itself in the carbon analytics market
              through unique capabilities and comprehensive features compared to
              leading competitors.
            </p>
          </div>
        </Section>
      </div>
      {/* Current Challenges in Carbon Management */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Key Competitive Advantages
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Real-time & Precise</h3>
            <p className="text-white/80 text-sm mt-2">
              Superior real-time tracking with 99% data accuracy through
              AI-driven validation systems.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Comprehensive Compliance
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Full alignment with GHG Protocol, IFRS S2, and ISO standards for
              seamless reporting
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Predictive Edge</h3>
            <p className="text-white/80 text-sm mt-2">
              Advanced ITO models with continuous learning loop for proactive
              emissions management
            </p>
          </div>
        </div>
      </Section>
      {/* Current Challenges in Carbon Management */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          How We Compare
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6"></div>
        <ComparisonTable />
      </Section>
      {/* CTA strip */}
      <Section className="py-16">
        <div className="rounded-3xl p-10 border border-white/10 bg-gradient-to-r from-cyan-600/20 to-emerald-600/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Let’s pilot at your site
              </h3>
              <p className="mt-2 text-white/80">
                Scope in a week. Deploy fast. Target 12‑month payback.
              </p>
            </div>
            <div className="md:text-right">
              <AnalyticsCTA
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow hover:shadow-lg transition"
              >
                Start scoping
              </AnalyticsCTA>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
