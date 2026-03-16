import Link from "next/link";
import Image from "next/image";
import Section from "./Section";
export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 mt-16">
      <Section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-k.jpg"
            width={164}
            height={64}
            alt="Kilovox"
            className="rounded-lg bg-white/5 p-1"
          />
          <div>
            <p className="font-semibold text-white">Kilovox</p>
            <p className="text-white/60 text-xs">
              © {new Date().getFullYear()} Kilovox.
            </p>
          </div>
        </div>
        <div className="text-white/60 text-xs flex gap-4">
          <Link href="/privacy" className="hover:text-white">
            Privacy
          </Link>
          <Link href="/responsible-ai" className="hover:text-white">
            Responsible AI
          </Link>
        </div>
      </Section>
    </footer>
  );
}
