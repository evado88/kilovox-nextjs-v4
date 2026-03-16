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
              Core Platform{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400">
                Capabilities
              </span>
            </h1>
            <p className="max-w-2xl text-white/80 text-lg">
              Kilovox automates carbon verification and reporting according to
              GHG Protocol, IFRS S2, and ISO standards, reducing compliance
              costs and time.
            </p>
          </div>
        </Section>
      </div>
      {/* Current Challenges in Carbon Management */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Real-time Emissions Tracking
        </h2>
        <p className="text-white/80 text-lg">
          Kilovox leverages IoT technology and advanced analytics to provide
          near-instantaneous insights into carbon emissions, enabling proactive
          management and immediate response to emission events.
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              IoT-Powered Integration
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Integrates IoT sensors with enterprise systems to collect data
              from energy meters, production lines, and environmental monitors.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">High-Frequency Updates</h3>
            <p className="text-white/80 text-sm mt-2">
              Updates emissions data at second or minute intervals, enabling
              real-time monitoring and response, unlike traditional monthly or
              quarterly reporting.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Data Verification</h3>
            <p className="text-white/80 text-sm mt-2">
              Multi-source data fusion and verification mechanisms ensure
              emission data accuracy, reducing estimation errors common in
              manual reporting.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Complete Traceability</h3>
            <p className="text-white/80 text-sm mt-2">
              All real-time data is fully traceable, providing an audit trail
              that enhances compliance and stakeholder trust.
            </p>
          </div>
        </div>
      </Section>
      {/* How it works */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Carbon Verification & Reporting
        </h2>
        <p className="text-white/80 text-lg">
          Kilovox automates carbon verification and reporting according to GHG
          Protocol, IFRS S2, and ISO standards, reducing compliance costs and
          time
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
        <br />
        <h2 className="text-2xl md:text-2xl font-bold text-white">
          Carbon Verification & Reporting Process
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Data Input & Integration
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Integration of emission data from various sources
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Algorithmic Verification
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Built-in algorithms ensure scientific validity of emissions
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> Report Generation</h3>
            <p className="text-white/80 text-sm mt-2">
              Automated generation of compliant reports
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Validation & Certification
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Certification against international standards
            </p>
          </div>
        </div>
        <br />
        <h2 className="text-2xl md:text-2xl font-bold text-white">
          International Standards Compliance
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">GHG Protocol</h3>
            <p className="text-white/80 text-sm mt-2">
              Gold Standard Verification
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">IFRS S2</h3>
            <p className="text-white/80 text-sm mt-2">
              Financial Reporting Standard
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> ISO Standards</h3>
            <p className="text-white/80 text-sm mt-2">Quality Assurance</p>
          </div>
        </div>
        <h2 className="text-2xl md:text-2xl font-bold text-white">
          Key Benefits
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> Time Efficiency</h3>
            <p className="text-white/80 text-sm mt-2">
              Report preparation reduced from weeks to days.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Compliance Assurance</h3>
            <p className="text-white/80 text-sm mt-2">
              Automated adherence to complex standards
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> Cost Reduction</h3>
            <p className="text-white/80 text-sm mt-2">
              Significant reduction in compliance costs
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> Stakeholder Trust</h3>
            <p className="text-white/80 text-sm mt-2">
              Enhanced credibility of ESG reports
            </p>
          </div>
        </div>
      </Section>
      {/* How it works */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Carbon Credit Generation
        </h2>
        <p className="text-white/80 text-lg">
          Kilovox transforms verified avoided emissions data into tradable
          carbon credits, providing financial value and simplifying market
          access
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Verified Emissions</h3>
            <p className="text-white/80 text-sm mt-2">
              Quantified and validated avoided emissions
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Credit Eligibility</h3>
            <p className="text-white/80 text-sm mt-2">
              Conversion to carbon credit eligible data
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white"> Registration</h3>
            <p className="text-white/80 text-sm mt-2">
              Facilitated carbon credit registration
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Market Access</h3>
            <p className="text-white/80 text-sm mt-2">
              Tradable carbon credits
            </p>
          </div>
        </div>
        <br />
        <h2 className="text-2xl md:text-2xl font-bold text-white">
          Key Benefits
        </h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Financial Value</h3>
            <p className="text-white/80 text-sm mt-2">
              Converts emission reduction efforts into economic benefits,
              supporting sustainable development
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Market Entry</h3>
            <p className="text-white/80 text-sm mt-2">
              Helps businesses enter carbon credit markets, expanding financing
              channels
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              {" "}
              Process Simplification
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Automates carbon credit generation, lowering barriers to market
              participation
            </p>
          </div>
        </div>
      </Section>
      {/* How it works */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Predictive Analytics & ITO Models
        </h2>
        <p className="text-white/80 text-lg">
          Kilovox leverages advanced AI to transform carbon management from
          reactive to proactive, using historical data to forecast trends and
          provide actionable reduction strategies
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Predictive Analytics</h3>
            <p className="text-white/80 text-sm mt-2">
              Forecasts emission trends using time series analysis, identifying
              patterns and potential spikes before they occur, enabling
              businesses to anticipate and prepare for future carbon landscapes
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Intervention Turbine Optimization (ITO)
            </h3>
            <p className="text-white/80 text-sm mt-2">
              AI-powered models analyze historical and real-time data to
              recommend specific, cost-effective reduction actions, transforming
              potential liabilities into opportunities for efficiency and
              savings
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Proactive Risk Management
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Identifies emission hotspots and potential compliance risks before
              they escalate, allowing businesses to implement targeted
              mitigation strategies and avoid costly penalties.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Continuous Learning</h3>
            <p className="text-white/80 text-sm mt-2">
              Models continuously retrain with new data, evolving in response to
              changing conditions and external factors, ensuring predictive
              accuracy improves over time through adaptive learning.
            </p>
          </div>
        </div>
        <br />
      </Section>
      {/* How it works */}
      <Section className="py-16" id="how-it-works">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Customizable Dashboards
        </h2>
        <p className="text-white/80 text-lg">
          Kilovox provides highly customizable dashboards that allow users to
          configure data visualization, reporting formats, and KPIs according to
          specific business needs.
        </p>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Data Visualization Configuration
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Customize charts, graphs, and visual elements to represent carbon
              data according to specific business needs
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">
              Report Format Customization
            </h3>
            <p className="text-white/80 text-sm mt-2">
              Configure report templates, formats, and content to meet
              organizational requirements and standards
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Custom KPIs</h3>
            <p className="text-white/80 text-sm mt-2">
              Define and track personalized Key Performance Indicators relevant
              to specific business objectives
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Role-Based Access</h3>
            <p className="text-white/80 text-sm mt-2">
              Configure dashboard access and data visibility based on user roles
              and responsibilities
            </p>
          </div>
        </div>
        <br />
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
