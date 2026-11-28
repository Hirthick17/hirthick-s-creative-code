import { ArrowRight, ArrowUpRight } from "lucide-react";
import { systems, type System } from "@/data/portfolio";
import { Chip, Container, Reveal, SectionHeading } from "./primitives";

function SystemBlock({ system, index }: { system: System; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article id={system.id} className="scroll-mt-24 border-t border-white/10 py-20 first:border-t-0 md:py-28">
      <div className={`grid items-center gap-12 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Reveal>
          <div className="group relative overflow-hidden rounded-[24px]">
            <img
              src={system.image}
              alt={system.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-2 p-6">
              {system.stack.slice(0, 4).map((s) => (
                <Chip key={s} dark>{s}</Chip>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] !text-white">
            {system.name}
          </h3>
          <p className="mt-4 text-[1.15rem] font-medium leading-[1.55] tracking-[-0.01em] !text-white/85">{system.tagline}</p>
          <p className="mt-5 text-[1rem] leading-[1.75] !text-white/80">{system.summary}</p>
          {system.link && (
            <a
              href={system.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-white underline underline-offset-4 hover:opacity-80"
            >
              {system.link.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </Reveal>
      </div>

      {/* How it works */}
      <div className="relative mt-16 grid gap-px overflow-hidden rounded-[20px] bg-white/20 sm:grid-cols-2 lg:grid-cols-4">
        {system.steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.08} className="relative bg-[#5B3DF5] p-7">
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#5B3DF5]">
                <step.icon className="h-[18px] w-[18px]" />
              </span>
              <span className="font-mono text-[0.75rem] text-white/60">0{i + 1}</span>
            </div>
            <div className="mt-6 text-[1rem] font-semibold tracking-[-0.015em] text-white">{step.title}</div>
            <p className="mt-2 text-[0.9rem] leading-[1.6] !text-white/75">{step.text}</p>
          </Reveal>
        ))}
      </div>

      {/* Capabilities + what it replaces */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {system.capabilities.map((c, i) => (
            <Reveal
              key={c.title}
              delay={(i % 4) * 0.05}
              className="rounded-[18px] border border-white/20 bg-white/[0.06] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <c.icon className="h-5 w-5 text-white" />
              <div className="mt-4 text-[0.95rem] font-semibold tracking-[-0.01em] text-white">{c.title}</div>
              <p className="mt-1.5 text-[0.86rem] leading-[1.55] !text-white/75">{c.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="rounded-[18px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-7">
          <div className="text-[1.05rem] font-semibold tracking-[-0.015em] text-white">What it replaces</div>
          <ul className="mt-6 space-y-5">
            {system.replaces.map((r) => (
              <li key={r.before} className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 text-[0.88rem] leading-[1.5]">
                <span className="text-white/40 line-through decoration-white/20">{r.before}</span>
                <ArrowRight className="mt-0.5 h-4 w-4 text-white" />
                <span className="text-white/85">{r.after}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {system.stack.map((s) => (
              <Chip key={s} dark>{s}</Chip>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function Systems() {
  return (
    <section id="systems" className="relative mt-24 bg-[#5B3DF5] py-24 md:mt-32 md:py-32">
      <Container>
        <SectionHeading
          dark
          title="Systems that run real operations"
          lead="Three systems I designed and engineered for businesses where the work was slow, manual and spread across people. Each one runs where the team already works."
        />
        <div className="mt-8">
          {systems.map((s, i) => (
            <SystemBlock key={s.id} system={s} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
