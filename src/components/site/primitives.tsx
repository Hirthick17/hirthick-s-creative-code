import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-6 md:px-10", className)}>{children}</div>;
}

/** Fades and lifts content into view once. */
export function Reveal({ delay = 0, className, children, ...rest }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ title, lead, dark = false }: { title: string; lead?: string; dark?: boolean }) {
  return (
    <Reveal className="max-w-[720px]">
      <h2
        className={cn(
          "text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em]",
          dark && "!text-white",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-5 text-[1.05rem] leading-[1.7] tracking-[-0.005em]", dark ? "!text-white/60" : "!text-[#4B5563]")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function Chip({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[0.78rem] font-medium leading-none tracking-[0.005em]",
        dark ? "border-white/12 bg-white/[0.04] text-white/75" : "border-[#E5E7EB] bg-white text-[#374151]",
      )}
    >
      {children}
    </span>
  );
}
