import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Github, Lock, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { work, type Work, type WorkCategory } from "@/data/portfolio";
import { Chip, Container, SectionHeading, ease } from "./primitives";

const filters: ("All" | WorkCategory)[] = ["All", "AI systems", "Web", "Research"];

const span: Record<Work["size"], string> = {
  lg: "md:col-span-2 md:row-span-2",
  md: "md:col-span-2",
  sm: "md:col-span-1",
};

function Tile({ item, onOpen }: { item: Work; onOpen: () => void }) {
  return (
    <motion.button
      layout
      layoutId={`tile-${item.id}`}
      onClick={onOpen}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ layout: { duration: 0.6, ease }, duration: 0.4 }}
      className={cn(
        "group relative min-h-[260px] overflow-hidden rounded-[22px] bg-[#111827] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3DF5]",
        span[item.size],
        item.center && "md:col-start-2",
      )}
    >
      <motion.img
        layoutId={`img-${item.id}`}
        src={item.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent" />
      {item.stat && (
        <div className="absolute right-5 top-5 rounded-xl bg-white/95 px-3 py-2 text-right backdrop-blur">
          <div className="text-[1.1rem] font-semibold leading-none tracking-[-0.03em] text-[#111827]">{item.stat.value}</div>
          <div className="mt-1 text-[0.68rem] text-[#6B7280]">{item.stat.label}</div>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="text-[0.8rem] font-medium text-white/55">{item.client}</div>
        <div className={cn("mt-1 font-semibold tracking-[-0.025em] text-white", item.size === "lg" ? "text-[1.8rem] leading-[1.1]" : "text-[1.2rem] leading-[1.2]")}>
          {item.title}
        </div>
        <p className="mt-2 max-h-0 overflow-hidden text-[0.88rem] leading-[1.55] !text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
          {item.summary}
        </p>
      </div>
      <span className="absolute left-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-transform duration-300 group-hover:rotate-90">
        <Plus className="h-4 w-4" />
      </span>
    </motion.button>
  );
}

function Detail({ item, onClose }: { item: Work; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-[#000000]/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={`tile-${item.id}`}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[760px] overflow-hidden rounded-[26px] bg-white"
      >
        <motion.img layoutId={`img-${item.id}`} src={item.image} alt="" className="h-[260px] w-full object-cover md:h-[320px]" />
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#111827] backdrop-blur hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className="p-8 md:p-10">
          <div className="text-[0.85rem] font-medium text-[#6B7280]">{item.client}</div>
          <h3 className="mt-1 text-[2rem] font-semibold leading-[1.1] tracking-[-0.035em]">{item.title}</h3>
          <p className="mt-4 text-[1.02rem] leading-[1.7] !text-[#374151]">{item.detail}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {item.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          {item.privateNote && (
            <p className="mt-6 flex items-center gap-2 rounded-xl bg-[#5B3DF5]/[0.07] px-4 py-3 text-[0.9rem] font-medium !text-[#5B3DF5]">
              <Lock className="h-4 w-4 shrink-0" /> {item.privateNote}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
          {item.href && (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-[0.9rem] font-medium text-white hover:bg-[#5B3DF5]"
            >
              Open project <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
            {item.github && (
              <a href={item.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-[0.9rem] font-medium text-[#111827] hover:border-[#5B3DF5] hover:text-[#5B3DF5]">
                <Github className="h-4 w-4" /> GitHub
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function WorkGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const items = useMemo(() => (filter === "All" ? work : work.filter((w) => w.category === filter)), [filter]);
  const open = work.find((w) => w.id === openId);

  return (
    <section id="work" className="scroll-mt-16 py-24 md:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading title="More work" lead="Client builds, product engineering and applied research. Open any tile for the details." />
          <div className="flex flex-wrap gap-1 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] p-1" role="tablist">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className="relative rounded-full px-4 py-2 text-[0.85rem] font-medium text-[#4B5563] transition-colors aria-selected:text-white"
              >
                {filter === f && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-[#111827]" transition={{ duration: 0.4, ease }} />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>

        <LayoutGroup>
          <motion.div layout className="mt-12 grid auto-rows-[260px] grid-flow-dense grid-cols-1 gap-4 md:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <Tile key={item.id} item={item} onOpen={() => setOpenId(item.id)} />
              ))}
            </AnimatePresence>
          </motion.div>
          <AnimatePresence>{open && <Detail item={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
        </LayoutGroup>
      </Container>
    </section>
  );
}
