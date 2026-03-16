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
              Industry{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400">
                Applications
              </span>
            </h1>
            <p className="max-w-2xl text-white/80 text-lg">
              Kilovox's carbon analytics platform delivers tailored solutions
              across diverse sectors, enabling businesses to quantify emissions,
              generate carbon credits, and meet regulatory standards.
            </p>
          </div>
        </Section>
      </div>
      {/* Current Challenges in Carbon Management */}
      <Section className="py-16" id="how-it-works">
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Energy & Utilities</h3>
            <p className="text-white/80 text-sm mt-2">
              Real-time tracking of emissions from power generation and energy
              distribution networks.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> Manufacturing</h3>
            <p className="text-white/80 text-sm mt-2">
              Carbon monitoring for industrial processes with complex supply
              chains.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Mining & Extractives</h3>
            <p className="text-white/80 text-sm mt-2">
              High-precision carbon tracking for mining operations and mineral
              processing.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Agriculture</h3>
            <p className="text-white/80 text-sm mt-2">
              Carbon accounting for agricultural production and food processing
              facilities
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Commercial & Real Estate
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Carbon management for commercial buildings and property
              development
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Technology & Startups</h3>
            <p className="text-white/80 text-sm mt-2">
              Carbon analytics for tech companies with energy intensive
              operations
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
