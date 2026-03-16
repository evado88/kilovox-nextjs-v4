
'use client';
import Link from "next/link";
import { track } from "./analytics";

export default function AnalyticsCTA({ href, children, event='cta_click', props={} }){
  return (
    <Link href={href} onClick={()=>track(event, props)} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow hover:shadow-lg transition">
      {children}
    </Link>
  );
}
