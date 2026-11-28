import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";
import { contact, proof } from "@/data/portfolio";
import { Container, ease } from "./primitives";

const headline = ["AI systems", "for real", "operations."];

function IdCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -60, rotate: -6 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 60, damping: 11, delay: 0.3 }}
      style={{ transformOrigin: "50% -120px" }}
      className="relative mx-auto w-full max-w-[360px]"
    >
      {/* Lanyard */}
      <div aria-hidden className="absolute -top-28 left-1/2 h-28 w-[18px] -translate-x-1/2 bg-[#5B3DF5]" />
      <div aria-hidden className="absolute -top-3 left-1/2 z-10 h-6 w-14 -translate-x-1/2 rounded-md bg-[#111827]" />

      <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_50px_100px_-40px_rgba(17,24,39,0.55)] ring-1 ring-black/5">
        <div className="relative h-36 bg-[#5B3DF5] px-7 pt-6">
          <div className="text-[0.8rem] font-semibold tracking-[0.02em] text-white/90">Hirthick Srinivaasan</div>
          <div className="text-[0.72rem] text-white/60">AI systems for real operations</div>
        </div>
        <div className="-mt-14 px-7 pb-7">
          <img
            src="/images/hirthick.jpg"
            alt="Portrait of Hirthick Srinivaasan"
            className="relative z-10 h-28 w-28 rounded-[22px] border-4 border-white object-cover object-top shadow-lg"
          />
          <div className="mt-5 text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111827]">
            Hirthick Srinivaasan
          </div>
          <div className="mt-1 text-[0.95rem] font-medium text-[#5B3DF5]">AI Systems Engineer</div>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-black/[0.07] pt-5 text-[0.8rem]">
            <div>
              <dt className="text-black/45">Studies</dt>
              <dd className="mt-0.5 font-medium text-[#111827]">B.Tech CSE (AI & Robotics)</dd>
            </div>
            <div>
              <dt className="text-black/45">Institute</dt>
              <dd className="mt-0.5 font-medium text-[#111827]">VIT Chennai</dd>
            </div>
            <div>
              <dt className="text-black/45">Focus</dt>
              <dd className="mt-0.5 font-medium text-[#111827]">Operations automation</dd>
            </div>
            <div>
              <dt className="text-black/45">Based in</dt>
              <dd className="mt-0.5 flex items-center gap-1 font-medium text-[#111827]">
                <MapPin className="h-3.5 w-3.5 text-[#5B3DF5]" /> Chennai, India
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex items-end justify-between">
            <div aria-hidden className="flex h-9 items-end gap-[3px]">
              {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 2].map((w, i) => (
                <span key={i} className="h-full bg-[#111827]" style={{ width: w }} />
              ))}
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#5B3DF5] text-white">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 md:pt-44">
      <Container className="relative grid items-center gap-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="text-[1.35rem] font-medium tracking-[-0.02em] !text-[#111827]"
          >
            Hi, I'm Hirthick. Welcome.
          </motion.p>
          <h1 className="mt-4 text-[clamp(2.9rem,7vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#111827]">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={i === 2 ? "block text-[#5B3DF5]" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
            className="mt-7 max-w-[540px] text-[1.12rem] leading-[1.7] !text-black/60"
          >
            I find where your operations slow down and build AI systems that move them faster, so you stay ahead of
            your competition. They run on the channels your team already uses.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#5B3DF5] px-6 py-3.5 text-[0.95rem] font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" /> Email me
            </a>
            <a
              href="#systems"
              className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-[0.95rem] font-medium text-[#111827] transition-colors hover:border-[#111827]"
            >
              See the systems <ArrowRight className="h-4 w-4 text-[#5B3DF5] transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        <div className="pt-24 lg:pt-10">
          <IdCard />
        </div>
      </Container>

      <Container className="relative mt-24 md:mt-32">
        <div className="grid grid-cols-2 border-y border-black/10 md:grid-cols-4">
          {proof.map((p, i) => (
            <div key={p.label} className={`py-8 pr-6 ${i > 0 ? "md:border-l md:border-black/10 md:pl-8" : ""}`}>
              <div className="text-[2.4rem] font-semibold leading-none tracking-[-0.045em] text-[#5B3DF5]">{p.value}</div>
              <div className="mt-2 text-[0.88rem] leading-snug text-black/55">{p.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
