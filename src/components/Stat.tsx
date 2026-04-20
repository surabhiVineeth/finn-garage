import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

type Props = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  accent?: boolean;
};

export function AnimatedNumber({
  value,
  decimals = 0,
}: {
  value: number;
  decimals?: number;
}) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) =>
    decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-DE")
  );

  useEffect(() => {
    const controls = animate(mv, value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [value, mv]);

  return <motion.span>{rounded}</motion.span>;
}

export function Stat({
  label,
  value,
  suffix,
  prefix,
  decimals,
  accent,
}: Props) {
  return (
    <div className="rounded-xl border backdrop-blur-sm p-5
      dark:border-ink-800 dark:bg-ink-900/60
      border-finn-grey100 bg-white">
      <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-2">
        {label}
      </div>
      <div
        className={`font-display text-3xl font-semibold tracking-tightest ${
          accent ? "text-accent" : "dark:text-ink-50 text-finn-ink"
        }`}
      >
        {prefix}
        <AnimatedNumber value={value} decimals={decimals} />
        {suffix && (
          <span className="dark:text-ink-400 text-finn-grey400 text-xl ml-1">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
