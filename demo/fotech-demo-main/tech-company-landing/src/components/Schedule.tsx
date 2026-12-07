"use client";

import { MotionConfig, motion } from "motion/react";
import { content } from "@/data/content";

const WEEKS = Array.from({ length: 8 }, (_, i) => i + 1);
const row = "grid gap-x-8 gap-y-3 md:grid-cols-[20rem_1fr]";

/** Lịch dự án mẫu: các thanh chạy lần lượt theo đúng thứ tự công việc. */
export default function Schedule() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="process">
        <h2 className="text-xl text-white md:text-2xl">Ví dụ lịch một dự án website trong 8 tuần</h2>
        <div className={`${row} mt-8 hidden md:grid`} aria-hidden="true">
          <span />
          <div className="grid grid-cols-8 text-sm text-white/70">
            {WEEKS.map((week) => (
              <span key={week}>Tuần {week}</span>
            ))}
          </div>
        </div>
        <motion.ol className="mt-4 md:mt-2" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.35 }}>
          {content.process.map(({ title, text, start, weeks }) => (
            <motion.li key={title} className={`${row} border-t border-white/25 py-5`}>
              <div>
                <h3 className="text-lg">
                  {title}
                  <span className="ml-2 text-sm font-normal text-highlight md:hidden">
                    {weeks > 1 ? `Tuần ${start}–${start + weeks - 1}` : `Tuần ${start}`}
                  </span>
                </h3>
                <p className="text-white/75">{text}</p>
              </div>
              <div className="grid grid-cols-8 items-center">
                <motion.div
                  data-reveal
                  className="flex h-3 origin-left md:h-9 items-center bg-highlight px-2 text-sm font-medium whitespace-nowrap text-brand-dark"
                  style={{ gridColumn: `${start} / span ${weeks}` }}
                  variants={{ hidden: { scaleX: 0, opacity: 0 }, shown: { scaleX: 1, opacity: 1 } }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <span className="max-md:sr-only">{weeks} tuần</span>
                </motion.div>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </MotionConfig>
  );
}
