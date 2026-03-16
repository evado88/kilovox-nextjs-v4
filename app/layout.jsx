
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";

export const metadata = {
  metadataBase: new URL("https://kilo-vox.com"),
  title: "Kilovox — AI + IoT for Industrial Efficiency",
  description: "AI + IoT that turns energy waste into profit & impact. Built in Africa, for Africa.",
  openGraph: { title: "Kilovox — AI + IoT for Industrial Efficiency", description: "Predict, optimize, verify. Energy savings + carbon revenue with investor-grade MRV.", url: "https://kilo-vox.com", siteName: "Kilovox", images: [{ url: "/kilovox-logo.png", width: 512, height: 512 }], locale: "en_ZA", type: "website" },
  twitter: { card: "summary", images: ["/kilovox-logo.png"] },
};

export default function RootLayout({ children }){
  return (<html lang="en">
    <head>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
      <script dangerouslySetInnerHTML={{__html:`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', (process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXX'));`}} />
      <script defer data-domain="kilo-vox.com" src="https://plausible.io/js/script.js"></script>
    </head>
    <body className="min-h-screen bg-kvxbg text-slate-100">
      <Navbar/>
      {children}
      <CookieBanner/>
      <Footer/>
    </body>
  </html>);
}
