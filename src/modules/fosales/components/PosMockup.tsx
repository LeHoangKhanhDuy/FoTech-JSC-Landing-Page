import { motion, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, MousePointer2, Pause, Play } from "lucide-react";
import { posSteps } from "../data/posDemo";
import { usePosDemo } from "../hooks/usePosDemo";

const ease = [0.22, 1, 0.36, 1] as const;
const control = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-orange-900 transition-colors hover:bg-orange-100 focus-visible:outline-orange-600";

function LoginFields({ progress }: { progress: MotionValue<number> }) {
  const username = useTransform(progress, t => "thu.ngan".slice(0, Math.max(0, Math.floor((t - 0.1) * 30))));
  const password = useTransform(progress, t => "••••••••".slice(0, Math.max(0, Math.floor((t - 0.4) * 30))));
  const field = "absolute left-[67.5%] z-[2] flex h-[3.4%] w-[16%] items-center bg-white text-[1.55cqw] @[450px]:text-[.86cqw] font-medium text-slate-800";
  return (
    <>
      <motion.span className={`${field} top-[43.4%]`}>{username}</motion.span>
      <motion.span className={`${field} top-[52.7%]`}>{password}</motion.span>
    </>
  );
}

function DemoPointer({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const { target, firstTarget } = posSteps[index];
  const [x, y] = target ?? [50, 50];
  const [firstX, firstY] = firstTarget ?? [x, y];
  const movement = firstTarget ? [0, 0.31, 0.46, 0.77] : [0, 0.74];
  const pathX = firstTarget ? [firstX - 9, firstX, firstX, x] : [x - 9, x];
  const pathY = firstTarget ? [firstY - 12, firstY, firstY, y] : [y - 12, y];
  const moveX = useTransform(progress, movement, pathX.map(v => v + "%"));
  const moveY = useTransform(progress, movement, pathY.map(v => v + "%"));
  const opacity = useTransform(progress, [0, 0.16, 0.92, 1], [0, 1, 1, 0]);
  const tap = useTransform(progress, firstTarget ? [0, 0.35, 0.39, 0.45, 0.82, 0.87, 0.96] : [0, 0.82, 0.87, 0.96],
    firstTarget ? [0, 0, 1, 0, 0, 1, 0] : [0, 0, 1, 0]);
  const scale = useTransform(tap, [0, 1], [1, 0.72]);
  const pulse = useTransform(tap, [0, 1], [0.4, 1.3]);

  if (!target) return null;
  return (
    <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ x: moveX, y: moveY, opacity }}>
      <motion.span className="absolute -top-[2.5cqw] -left-[2.5cqw] size-[5cqw] rounded-full border border-white bg-orange-500/60"
        style={{ scale: pulse, opacity: tap }} />
      <motion.div className="size-[3.5cqw] origin-top-left drop-shadow-md" style={{ scale }}>
        <MousePointer2 className="size-full -translate-1/4 fill-slate-900 text-white" />
      </motion.div>
    </motion.div>
  );
}

export default function PosMockup() {
  const { ref, index, step, compact, progress, paused, reducedMotion, selectStep, markLoaded, shouldLoad, firstAdded, toggle } = usePosDemo();
  const [cx, cy, scale] = compact ? step.mobile : step.desktop;
  const focusX = compact && step.firstTarget && !firstAdded && !reducedMotion ? step.firstTarget[0] : cx;

  return (
    <figure ref={ref} aria-label="Mô phỏng bán hàng trên FoSales"
      className="relative mx-auto w-full max-w-[760px] min-w-0 select-none rounded-[1.7rem] bg-white/85 p-2 shadow-[0_26px_70px_-25px_#c45c2560] ring-1 ring-white @container sm:p-3 sm:rounded-[2.25rem]">
      <div className={`relative isolate overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-orange-900/10 sm:rounded-[1.6rem] ${compact ? "aspect-[1.14]" : "aspect-[2.03]"}`}>
        <div className="absolute top-1/2 left-1/2 aspect-[2.03] h-full -translate-1/2">
          <motion.div className="relative size-full" initial={false}
            animate={{ x: (50 - focusX) * scale + "%", y: (50 - cy) * scale + "%", scale }}
            transition={{ duration: reducedMotion ? 0 : 0.72, ease }}>
            {posSteps.map(({ src, label }, i) => shouldLoad(i) && (
              <img key={src} src={src} alt={label} aria-hidden={index !== i}
                draggable={false} decoding="async" fetchPriority={i === 0 ? "high" : "low"}
                loading={i === 0 ? "eager" : "lazy"} onLoad={() => markLoaded(i)}
                className={`absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-safe:duration-300 ${i === index ? "z-[1] opacity-100" : "opacity-0 motion-safe:delay-300"}`} />
            ))}
            {index === 0 && !reducedMotion && <LoginFields progress={progress} />}
            {step.firstTarget && firstAdded && (
              <div className="absolute top-[29.4%] left-[16.2%] z-[2] h-[33.3%] w-[11.3%] rounded-[.6cqw] ring-1 ring-orange-400">
                <span className="absolute top-[5%] right-[8%] grid size-[1.7cqw] place-items-center rounded-full bg-[#EC5F0A] text-[.9cqw] text-white">1</span>
              </div>
            )}
            {!reducedMotion && <DemoPointer index={index} progress={progress} />}
          </motion.div>
        </div>
      </div>
      <figcaption className="px-1 pt-3 pb-1 sm:px-3">
        <div aria-hidden="true" className="flex gap-1.5">
          {posSteps.map(({ src }, i) => (
            <span key={src} className="h-1 flex-1 overflow-hidden rounded-full bg-orange-100">
              <motion.span className="block size-full origin-left bg-[#EC5F0A]"
                style={{ scaleX: i === index && !reducedMotion ? progress : Number(i <= index) }} />
            </span>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-1">
          <div className="mr-auto min-w-0 pl-1">
            <p className="text-[10px] font-bold tracking-widest text-orange-700 uppercase">Bước {index + 1} / {posSteps.length}</p>
            <p className="text-sm leading-5 font-bold text-slate-900 @max-[445px]:min-h-10 sm:text-base">{step.label}</p>
          </div>
          <button type="button" className={control} onClick={() => selectStep(index - 1)} aria-label="Bước trước">
            <ChevronLeft size={19} />
          </button>
          {!reducedMotion && (
            <button type="button" className={`${control} bg-orange-100 hover:bg-orange-200`} onClick={toggle}
              aria-label={paused ? "Tiếp tục mô phỏng" : "Tạm dừng mô phỏng"}>
              {paused ? <Play size={17} /> : <Pause size={17} />}
            </button>
          )}
          <button type="button" className={control} onClick={() => selectStep(index + 1)} aria-label="Bước tiếp theo">
            <ChevronRight size={19} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
