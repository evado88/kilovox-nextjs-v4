
import Section from "../../components/Section";

export const metadata = { title: "SLA & Support — Kilovox" };

export default function Page(){
  return (
    <main>
      <Section className="py-14">
        <h1 className="text-4xl font-black text-white">SLA & Support</h1>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900">Standard</h3>
            <ul className="text-slate-700 text-sm mt-2 list-disc pl-5 space-y-1">
              <li>Email support (business hours)</li>
              <li>Monthly optimization report</li>
              <li>Security updates & patches</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900">Priority</h3>
            <ul className="text-slate-700 text-sm mt-2 list-disc pl-5 space-y-1">
              <li>24/7 incident channel</li>
              <li>Quarterly on-site review</li>
              <li>Dedicated TAM</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900">Enterprise</h3>
            <ul className="text-slate-700 text-sm mt-2 list-disc pl-5 space-y-1">
              <li>Custom SLAs (response/restore)</li>
              <li>On-prem + private networking</li>
              <li>Compliance audits & MRV support</li>
            </ul>
          </div>
        </div>
      </Section>
    </main>
  );
}
