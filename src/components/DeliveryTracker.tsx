import { motion } from "framer-motion";

type Step = {
  id: string;
  label: string;
  subtitle: string;
  status: "done" | "current" | "pending";
  timestamp?: string;
};

type Props = {
  title?: string;
  variant?: "active-delivery" | "post-delivery";
};

const ACTIVE_STEPS: Step[] = [
  { id: "1", label: "Subscription confirmed", subtitle: "Online checkout complete", status: "done", timestamp: "Mon 01 Apr · 09:12" },
  { id: "2", label: "Vehicle prepared", subtitle: "De-packaging, key programming", status: "done", timestamp: "Tue 02 Apr · 14:40" },
  { id: "3", label: "Multi-point inspection", subtitle: "47 checks passed", status: "done", timestamp: "Tue 02 Apr · 17:22" },
  { id: "4", label: "In transit", subtitle: "Munich logistics hub → Berlin", status: "current", timestamp: "ETA Thu 04 Apr · ~14:30" },
  { id: "5", label: "Driver assigned", subtitle: "You'll see name, photo & live location", status: "pending" },
  { id: "6", label: "Delivered at your door", subtitle: "Photo handover + digital keys", status: "pending" },
];

const POST_STEPS: Step[] = [
  { id: "1", label: "Subscription confirmed", subtitle: "Online checkout complete", status: "done", timestamp: "Mon 03 Feb · 10:02" },
  { id: "2", label: "Vehicle prepared", subtitle: "De-packaging, key programming", status: "done", timestamp: "Tue 04 Feb · 12:15" },
  { id: "3", label: "Multi-point inspection", subtitle: "47 checks passed", status: "done", timestamp: "Tue 04 Feb · 16:03" },
  { id: "4", label: "In transit", subtitle: "Munich → Berlin", status: "done", timestamp: "Wed 05 Feb · 08:40" },
  { id: "5", label: "Driver assigned", subtitle: "Lukas H. · 5.0 ★", status: "done", timestamp: "Wed 05 Feb · 09:30" },
  { id: "6", label: "Delivered at your door", subtitle: "Photo handover · 23 photos archived", status: "done", timestamp: "Wed 05 Feb · 14:12" },
];

export function DeliveryTracker({ title, variant = "active-delivery" }: Props) {
  const steps = variant === "active-delivery" ? ACTIVE_STEPS : POST_STEPS;
  const currentIdx = steps.findIndex((s) => s.status === "current");
  const progressPct =
    variant === "post-delivery"
      ? 100
      : currentIdx === -1
      ? 100
      : (currentIdx / (steps.length - 1)) * 100;

  return (
    <section className="rounded-2xl border p-6 md:p-8 dark:border-ink-800 dark:bg-ink-900/40 border-finn-grey100 bg-white">
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-accent mb-1">
            {variant === "active-delivery" ? "Delivery in progress" : "Delivered"}
          </div>
          <h3 className="font-display text-xl font-semibold tracking-tight">
            {title ??
              (variant === "active-delivery"
                ? "Your car is on the way"
                : "How your car arrived")}
          </h3>
        </div>
        {variant === "active-delivery" && (
          <div className="rounded-full bg-signal-green/10 border border-signal-green/30 text-signal-green px-3 py-1 text-xs font-medium flex items-center gap-1.5 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-green animate-pulse-soft" />
            On time
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="relative h-1.5 dark:bg-ink-800 bg-finn-grey50 rounded-full mb-8 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 bg-accent rounded-full"
        />
      </div>

      {/* Steps */}
      <ol className="relative">
        <span className="absolute left-[11px] top-2 bottom-2 w-px dark:bg-ink-800 bg-finn-grey100" />
        {steps.map((step, i) => (
          <motion.li
            key={step.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
            className="relative pl-9 pb-5 last:pb-0"
          >
            <span
              className={`absolute left-0 top-1 w-[23px] h-[23px] rounded-full grid place-items-center border-2 ${
                step.status === "done"
                  ? "bg-accent border-accent text-ink-950"
                  : step.status === "current"
                  ? "bg-accent/20 border-accent text-accent animate-pulse-soft"
                  : "dark:bg-ink-900 dark:border-ink-700 bg-white border-finn-grey200"
              }`}
            >
              {step.status === "done" && (
                <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" fill="none">
                  <path
                    d="M1 5l2.5 2.5L9 1.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              {step.status === "current" && (
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              )}
            </span>
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <div>
                <div
                  className={`font-medium text-sm ${
                    step.status === "pending"
                      ? "dark:text-ink-400 text-finn-grey400"
                      : ""
                  }`}
                >
                  {step.label}
                </div>
                <div className="text-xs dark:text-ink-400 text-finn-grey600 mt-0.5">
                  {step.subtitle}
                </div>
              </div>
              {step.timestamp && (
                <div
                  className={`text-[11px] uppercase tracking-widest ${
                    step.status === "current"
                      ? "text-accent font-medium"
                      : "dark:text-ink-400 text-finn-grey400"
                  }`}
                >
                  {step.timestamp}
                </div>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
