import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Code2, Github, GraduationCap, Linkedin, Mail, Youtube } from "lucide-react";
import { contact, coreSkills, education, process, stack, vision } from "@/data/portfolio";
import { Container, Reveal, SectionHeading } from "./primitives";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

/** Apple-style reading: each word lights up as the section scrolls through. */
export function Vision() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = vision.split(" ");
  return (
    <section id="vision" className="scroll-mt-16 bg-black py-28 md:py-40">
      <Container>
        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] !text-[#5B3DF5]">
          My vision
        </h2>
        <p
          ref={ref}
          className="mt-10 max-w-[1000px] text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-[1.22] tracking-[-0.03em] !text-white"
        >
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </Container>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="scroll-mt-16 py-24 md:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              title="How I work with a business"
              lead="Most slow operations aren't a technology problem. They're a handful of repeated steps nobody has had time to look at. I start there."
            />
            <Reveal delay={0.15} className="mt-10 overflow-hidden rounded-[22px]">
              <img src="/images/servers.jpg" alt="Server infrastructure" loading="lazy" className="aspect-[16/10] w-full object-cover grayscale" />
            </Reveal>
          </div>
          <div className="grid gap-4">
            {process.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.06}
                className="group flex gap-6 rounded-[22px] border border-black/[0.08] bg-white p-7 transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(91,61,245,0.45)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#5B3DF5]/10 text-[#5B3DF5] transition-colors group-hover:bg-[#5B3DF5] group-hover:text-white">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.78rem] text-black/35">0{i + 1}</span>
                    <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  </div>
                  <p className="mt-2 text-[0.98rem] leading-[1.65] !text-black/60">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-[#5B3DF5] py-24 md:py-32">
      <Container>
        <SectionHeading dark title="Skills and tools" lead="The stack behind the systems, and the computer science underneath it." />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stack.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.06} className="rounded-[22px] border border-white/20 bg-white/[0.07] p-6">
              <div className="text-[1.05rem] font-semibold tracking-[-0.015em] text-white">{g.group}</div>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-[0.82rem] font-medium text-[#111827]">
                    {it.logo ? (
                      <img
                        src={`https://cdn.simpleicons.org/${it.logo}/5B3DF5`}
                        alt=""
                        loading="lazy"
                        className="h-4 w-4 shrink-0"
                        onError={(e) => (e.currentTarget.style.display = "none")}
                      />
                    ) : (
                      <Code2 className="h-4 w-4 shrink-0 text-[#5B3DF5]" />
                    )}
                    <span className="truncate">{it.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap gap-2">
          {coreSkills.map((s) => (
            <span key={s} className="rounded-full border border-white/30 px-4 py-2 text-[0.85rem] font-medium text-white">
              {s}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="py-24 md:py-32">
      <Container>
        <SectionHeading title="Education" />
        <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.06} className="grid items-center gap-4 py-8 md:grid-cols-[auto_1fr_auto_auto] md:gap-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#5B3DF5]/10 text-[#5B3DF5]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[1.3rem] font-semibold tracking-[-0.025em]">{e.school}</h3>
                <p className="mt-1 text-[0.98rem] !text-black/60">{e.course}</p>
              </div>
              <span className="text-[0.92rem] text-black/50">{e.period}</span>
              <span className="text-[1.5rem] font-semibold tracking-[-0.03em] text-[#5B3DF5]">{e.score}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 pb-10">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[32px] bg-black px-8 py-20 md:px-16 md:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full opacity-70 blur-[110px]"
            style={{ background: "radial-gradient(circle, rgba(91,61,245,0.55), transparent 70%)" }}
          />
          <div className="relative max-w-[760px]">
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] !text-white">
              Is part of your business still running on notebooks and follow-up calls?
            </h2>
            <p className="mt-6 max-w-[560px] text-[1.08rem] leading-[1.7] !text-white/60">
              Tell me where the work slows down. I'll reply with how I would approach it.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#5B3DF5] px-7 py-4 text-[1rem] font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" /> {contact.email}
            </a>
              <a href={contact.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-[1rem] font-medium text-white hover:border-white">
                <Youtube className="h-4 w-4" /> YouTube: Hirthick's Vision
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-10">
      <Container className="flex flex-col items-start justify-between gap-4 text-[0.85rem] text-black/55 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} Hirthick Srinivaasan. Chennai, India.</span>
        <div className="flex items-center gap-5">
          <a href={contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#5B3DF5]">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={contact.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#5B3DF5]">
            <Youtube className="h-4 w-4" /> YouTube
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#5B3DF5]">
            <Linkedin className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
