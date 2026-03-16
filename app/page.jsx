"use client";
import Section from "../components/Section";
import LogosRow from "../components/LogosRow";
import AwardChips from "../components/AwardChips";
import Link from "next/link";
import AnalyticsCTA from "../components/AnalyticsCTA";

export default function Home() {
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
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/90 backdrop-blur-sm text-sm">
              Demo Dashboards • IoT/AI • Africa-built
            </span>
            <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
              Turn energy waste into{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400">
                profit & impact
              </span>
            </h1>
            <p className="max-w-2xl text-white/80 text-lg">
              Real-time monitoring, anomaly detection, and carbon MRV that pays
              for itself. Bold, secure, and built for industrial reality.
            </p>
        
            <AwardChips />
            <div className="flex items-center gap-3">
              <AnalyticsCTA
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow hover:shadow-lg transition"
              >
                Request pilot
              </AnalyticsCTA>
              <Link
                href="/product"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold border border-white/20 text-white hover:bg-white/5"
              >
                How it works
              </Link>
            </div>
          </div>
        </Section>
      </div>

      <LogosRow />

      {/* Current Challenges in Carbon Management */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Current Challenges in Carbon Management
        </h2>
        <p className="text-white/80 text-lg">
          Companies face significant obstacles in effectively managing carbon
          emissions and meeting sustainability goals. These challenges hinder
          progress toward carbon neutrality and compliance with growing
          environmental standards.
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              1) Real-time Quantification & Verification
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Difficulty in accurately and instantly quantifying and verifying
              avoided emissions, requiring time-consuming manual calculations
              and periodic inventories.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              2) Carbon Credit Generation
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Complex process of converting carbon impacts into tradable carbon
              credit data, lacking standardization and efficiency in generation.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              3) Compliance Requirements
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Need to adhere to multiple international standards (GHG Protocol,
              IFRS S2, ISO), resulting in high compliance costs and operational
              burdens.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              4) Lack of Predictive Capabilities
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Traditional methods struggle to provide forward-looking analysis
              and effective emission reduction intervention models, limiting
              proactive management.
            </p>
          </div>
        </div>
      </Section>
      {/* How it works */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          How Kilovox works
        </h2>
        <p className="text-white/80 text-lg">
          Kilovox is an advanced carbon analytics platform developed by Henko
          Tech, designed to revolutionize carbon management through real time
          quantification, verification, and financial transformation.
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Real-time Quantification & Verification
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Captures and validates emission reduction data with unprecedented
              accuracy and immediacy, enabling instant insights and action.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Carbon Credit-Eligible Data
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Transforms verified emission reductions into tradable carbon
              credit assets, creating financial value from sustainability
              efforts.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              {" "}
              International Standards Compliance
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Adheres to GHG Protocol, IFRS S2, and ISO standards, ensuring
              global recognition and simplified compliance for businesses.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Comprehensive Industry Solution
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Delivers tailored carbon management capabilities across energy,
              manufacturing, mining, agriculture, commercial, and technology
              sectors.
            </p>
          </div>
        </div>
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
