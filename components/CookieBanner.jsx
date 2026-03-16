
'use client';
import { useState, useEffect } from 'react';
export default function CookieBanner(){
  const [open, setOpen] = useState(false);
  useEffect(()=>{ if(typeof window!=='undefined' && !localStorage.getItem('kvx_cookie_ack')) setOpen(true); },[]);
  if(!open) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-black/80 backdrop-blur border-t border-white/10 p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-sm text-white/90">
        <p>We use cookies for basic analytics. <a href="/privacy" className="underline">Learn more</a>.</p>
        <div className="flex gap-2">
          <button onClick={()=>{localStorage.setItem('kvx_cookie_ack','1');setOpen(false);}} className="rounded-xl px-4 py-2 bg-white/10 border border-white/20">Decline</button>
          <button onClick={()=>{localStorage.setItem('kvx_cookie_ack','1');setOpen(false);}} className="rounded-xl px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white">Accept</button>
        </div>
      </div>
    </div>
  );
}
