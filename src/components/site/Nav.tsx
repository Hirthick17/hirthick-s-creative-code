import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { contact } from "@/data/portfolio";
import { Container } from "./primitives";

const links = [
  { href: "#systems", label: "Systems" },
  { href: "#work", label: "Work" },
  { href: "#vision", label: "Vision" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300",
        scrolled ? "border-b border-black/[0.06] bg-white/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="text-[1rem] font-semibold tracking-[-0.02em] text-[#111827]">
          Hirthick Srinivaasan
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.88rem] font-medium text-[#4B5563] transition-colors hover:text-[#111827]">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-[0.85rem] font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          <Mail className="h-4 w-4" /> Email me
        </a>
      </Container>
    </header>
  );
}
