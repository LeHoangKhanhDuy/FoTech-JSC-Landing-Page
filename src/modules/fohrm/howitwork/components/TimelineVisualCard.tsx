import { motion } from 'framer-motion';
import type { TimelineVisualCardProps } from '@/modules/fohrm/howitwork/types/howItWorkTypes';

export function TimelineVisualCard({
  step,
  isActive,
  onActionClick,
}: TimelineVisualCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onClick={onActionClick}
      className={`group relative mx-auto w-full max-w-[540px] md:max-w-none transition-all duration-500 cursor-pointer select-none ${
        isActive ? 'scale-[1.02]' : 'hover:scale-[1.01]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-6 -z-10 rounded-3xl transition-opacity duration-500 blur-2xl ${
          isActive
            ? 'opacity-100 bg-blue-500/20 dark:bg-blue-500/35'
            : 'opacity-0 group-hover:opacity-70 bg-blue-500/10 dark:bg-blue-500/20'
        }`}
      />

      <div className="relative flex w-full items-center justify-center">
        <img
          src={step.image}
          alt={step.imageAlt || step.title}
          loading="lazy"
          decoding="async"
          className={`w-full h-auto object-contain transition-all duration-500 ease-out group-hover:scale-[1.02] ${
            isActive
              ? 'drop-shadow-[0_18px_34px_rgba(37,99,235,0.22)] dark:drop-shadow-[0_20px_40px_rgba(37,99,235,0.45)]'
              : 'drop-shadow-[0_10px_24px_rgba(15,23,42,0.08)] dark:drop-shadow-[0_12px_28px_rgba(2,8,23,0.7)]'
          }`}
        />
      </div>
    </motion.div>
  );
}

export default TimelineVisualCard;
