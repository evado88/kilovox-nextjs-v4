
import Section from "../../components/Section";
import Link from "next/link";
import { getAllCaseSlugs, getCaseBySlug } from "../../lib/caseStudies";

export const metadata = { title: "Case Studies — Kilovox" };

export default function CaseStudiesPage(){
  const slugs = getAllCaseSlugs();
  const entries = slugs.map(s => ({ slug: s, ...getCaseBySlug(s) }));
  return (
    <main>
      <Section className="py-14">
        <h1 className="text-4xl font-black text-white">Case Studies</h1>
        <p className="mt-3 text-white/80">Baseline → intervention → outcome → ROI. Audit-friendly, investor-ready.</p>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {entries.map(({ slug, meta }) => (
            <Link key={slug} href={`/case-studies/${slug}`} className="rounded-2xl bg-white p-6 border border-slate-200 hover:shadow">
              <h3 className="font-semibold text-slate-900">{meta.title}</h3>
              <p className="text-slate-700 text-sm mt-2">{meta.sector} • {meta.location}</p>
              <ul className="text-slate-700 text-xs mt-3 list-disc pl-5">
                <li><strong>Baseline:</strong> {meta.baseline}</li>
                <li><strong>Intervention:</strong> {meta.intervention}</li>
                <li><strong>Outcome:</strong> {meta.outcome}</li>
                <li><strong>ROI:</strong> {meta.roi}</li>
              </ul>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
