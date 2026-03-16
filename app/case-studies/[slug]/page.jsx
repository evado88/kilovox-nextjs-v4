
import Section from "../../../components/Section";
import { getAllCaseSlugs, getCaseBySlug } from "../../../lib/caseStudies";

export async function generateStaticParams(){
  const slugs = getAllCaseSlugs();
  return slugs.map(slug => ({ slug }));
}

export default function CaseStudy({ params }){
  const { meta, html } = getCaseBySlug(params.slug);
  return (
    <main>
      <Section className="py-14">
        <h1 className="text-4xl font-black text-white">{meta.title}</h1>
        <p className="text-white/80 mt-2">{meta.sector} • {meta.location}</p>
        <div className="mt-4 text-white/90 text-sm">
          <div className="rounded-2xl bg-white p-6 border border-slate-200 text-slate-800" dangerouslySetInnerHTML={{__html: html}}/>
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-4 text-white/85 text-sm">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong>Baseline:</strong> {meta.baseline}</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong>Intervention:</strong> {meta.intervention}</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong>Outcome:</strong> {meta.outcome}</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong>ROI:</strong> {meta.roi}</div>
        </div>
      </Section>
    </main>
  );
}
