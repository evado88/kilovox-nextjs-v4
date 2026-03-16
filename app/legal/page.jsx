
import Section from "../../components/Section";

export const metadata = { title: "Legal — Kilovox" };

export default function Page(){
  return (
    <main>
      <Section className="py-14">
        <h1 className="text-4xl font-black text-white">Legal</h1>
        <div className="mt-4 text-white/80 max-w-3xl">
          <p className="mt-2">This site and service are provided by Kilovox. Terms of service and data processing addendum are available upon request. All trademarks are property of their respective owners. Nothing on this site constitutes financial advice.</p>
          <p className="mt-2">We will publish full Terms & Conditions and DPA once final counsel review is complete.</p>
        </div>
      </Section>
    </main>
  );
}
