
import Image from "next/image";

const items = [
  { name: "GCIP", src: "/logos/gcip.svg", alt: "Global Cleantech Innovation Programme (placeholder)", note: "Data Collection" },
  { name: "DFIs", src: "/logos/dfi.svg", alt: "Development Finance Institutions (placeholder)", note: "AI Processing" },
  { name: "Universities", src: "/logos/university.svg", alt: "University partners (placeholder)", note: "Validation" },
  { name: "Mines", src: "/logos/mining.svg", alt: "Mining partners (placeholder)", note: "Carbon Intelligence" },
  { name: "Utilities/IPPs", src: "/logos/ipp.svg", alt: "IPP partners (placeholder)", note: "Actionable Insights" },
];

export default function LogosRow(){
  return (
    <div className="w-full py-10 border-y border-white/10 bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-6">
        {items.map((it) => (
          <div key={it.name} className="rounded-xl border border-white/10 px-4 py-4 text-center hover:bg-white/10 transition">
            <div className="grid place-items-center">
              <Image src={it.src} width={160} height={50} alt={it.alt} className="opacity-90" />
            </div>
            <div className="text-xs text-white/60 mt-2">{it.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
