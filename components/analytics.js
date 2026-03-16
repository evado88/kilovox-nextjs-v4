
'use client';
export function track(event, props = {}){
  try { if (window?.plausible) window.plausible(event, { props }); } catch {}
  try { if (window?.gtag) window.gtag('event', event, props); } catch {}
}
