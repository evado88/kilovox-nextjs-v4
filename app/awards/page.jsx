"use client";
import Section from "../../components/Section";
import LogosRow from "../../components/LogosRow";
import AwardChips from "../../components/AwardChips";
import Link from "next/link";
import AnalyticsCTA from "../../components/AnalyticsCTA";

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
            <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
              Industry Recognition &{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400">
                Future Outlook
              </span>
            </h1>
          </div>
        </Section>
      </div>
      {/* Current Challenges in Carbon Management */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Industry Recognition
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              GCIP /VERTO/ AWIEF Awards Finalists
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Finalist in the GCIP / AWIEF / VERTO Awards program, recognizing
              excellence in carbon management solutions.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              {" "}
              Naspers Tech Founders Award Nominees
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Nominee for the prestigious Naspers Tech Founders Award,
              highlighting innovation in the tech sector.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Proven Track Record</h3>
            <p className="text-white/80 text-sm mt-2">
              Successfully verified through NDA-protected pilot projects,
              demonstrating proven results and effectiveness.
            </p>
          </div>
        </div>
      </Section>
      {/* How it works */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Strategic Recommendations for Growth
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Continuous Technology Innovation
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Further invest in R&D to enhance predictive analysis and
              intervention models, keeping ahead of technological trends.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Market Share Expansion</h3>
            <p className="text-white/80 text-sm mt-2">
              Actively expand new industry applications and international
              markets to increase global presence.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              {" "}
              Deepening Partnerships
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Establish cooperation with industry leaders and tech providers to
              jointly promote carbon management solutions.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              {" "}
              User Experience Optimization
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Continuously improve platform interface and functions to enhance
              user satisfaction and engagement
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
