import { CarImage } from "../components/CarImage";
import { Stat } from "../components/Stat";
import { DeliveryTracker } from "../components/DeliveryTracker";
import { useActiveCar, useGarage } from "../store/useGarage";
import { euro, km, daysFromNow } from "../lib/format";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function MyCar() {
  const car = useActiveCar();
  const { kmUsedThisMonth, monthlyKmAllowance, totalKmDriven, subscriptionTerm } =
    useGarage();
  const kmPct = Math.min(100, (kmUsedThisMonth / monthlyKmAllowance) * 100);
  const monthsIn = 2;
  const monthsLeft = subscriptionTerm - monthsIn;

  return (
    <div className="px-5 md:px-10 py-8 md:py-12 max-w-6xl mx-auto">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1">
            Your Subscription
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tightest">
            Good afternoon, Surabhi.
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-signal-green">
          <span className="w-1.5 h-1.5 rounded-full bg-signal-green animate-pulse-soft" />
          All systems healthy
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.5 }}
        className="rounded-2xl border overflow-hidden mb-8
          dark:border-ink-800 dark:bg-ink-900/40
          border-finn-grey100 bg-white"
      >
        <div className="grid md:grid-cols-5 gap-0">
          <div className="md:col-span-3 h-[340px] md:h-[420px] dark:bg-gradient-to-br dark:from-ink-900 dark:to-ink-950 bg-finn-grey50">
            <CarImage car={car} priority />
          </div>
          <div className="md:col-span-2 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l dark:border-ink-800 border-finn-grey100">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-accent mb-2">
                Currently yours
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tightest leading-tight">
                {car.make}
              </h2>
              <h3 className="font-display text-xl md:text-2xl dark:text-ink-300 text-finn-grey600 tracking-tight">
                {car.model}
              </h3>
              <p className="text-sm dark:text-ink-300 text-finn-grey600 mt-4 leading-relaxed">
                {car.tagline}
              </p>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              <Row label="Monthly" value={euro(car.pricePerMonth)} />
              <Row label="Term" value={`${subscriptionTerm} months`} />
              <Row
                label="Next swap window"
                value={daysFromNow(monthsLeft * 30)}
              />
              <Row label="Delivery status" value="Delivered" good />
            </div>
            <Link
              to="/swap"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-soft transition-colors text-ink-950 font-semibold py-3 rounded-lg text-sm"
            >
              Swap to another car →
            </Link>
          </div>
        </div>
      </motion.section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Stat label="Distance this month" value={kmUsedThisMonth} suffix="km" />
        <Stat
          label="Monthly allowance"
          value={monthlyKmAllowance}
          suffix="km"
        />
        <Stat label="Total distance" value={totalKmDriven} suffix="km" />
        <Stat
          label="CO₂ saved vs petrol"
          value={car.co2SavedKgPerMonth * monthsIn}
          suffix="kg"
          accent
        />
      </section>

      <section className="rounded-2xl border p-6 md:p-8 mb-8
        dark:border-ink-800 dark:bg-ink-900/40
        border-finn-grey100 bg-white">
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-display text-lg font-semibold">This month's km</h3>
          <div className="text-sm dark:text-ink-400 text-finn-grey600">
            {km(kmUsedThisMonth)} / {km(monthlyKmAllowance)}
          </div>
        </div>
        <div className="h-2 rounded-full overflow-hidden dark:bg-ink-800 bg-finn-grey50">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${kmPct}%` }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="mt-3 text-xs dark:text-ink-400 text-finn-grey600">
          On track — you're using {Math.round(kmPct)}% of your monthly
          allowance.
        </div>
      </section>

      <div className="mb-8">
        <DeliveryTracker variant="post-delivery" />
      </div>

      <section className="rounded-2xl border p-6 md:p-8
        dark:border-ink-800 dark:bg-ink-900/40
        border-finn-grey100 bg-white">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <h3 className="font-display text-lg font-semibold">
              What's happening with your car
            </h3>
            <p className="text-xs dark:text-ink-400 text-finn-grey600 mt-1">
              Live updates from your {car.make} · pulled in real-time
            </p>
          </div>
          <button className="text-sm text-accent hover:underline">
            See all →
          </button>
        </div>

        <div className="space-y-3">
          <ActivityCard
            icon="⚡"
            category="Software"
            tone="accent"
            title="Over-the-air update installed"
            detail="v2026.4.2 · improved regen braking map, faster preconditioning"
            timestamp="2h ago"
            pulse
            cta="View release notes"
          />
          <ActivityCard
            icon="✓"
            category="Health"
            tone="green"
            title="Maintenance check cleared"
            detail="Remote diagnostics passed all 47 systems — battery, brakes, tyres, 12V, HVAC, drivetrain"
            timestamp="3 days ago"
          />
          <ActivityCard
            icon="🔋"
            category="Battery"
            tone="green"
            title="Battery health: 98.2%"
            detail="Degradation 1.8% over 32,140 km — well within expected range"
            timestamp="1 week ago"
            cta="Open battery report"
          />
          <ActivityCard
            icon="📅"
            category="Scheduled"
            tone="blue"
            title="Annual inspection booked"
            detail={`${daysFromNow(45)} · 09:00–11:00 · courtesy car arranged`}
            timestamp="Upcoming"
            cta="Reschedule"
          />
          <ActivityCard
            icon="🎯"
            category="Milestone"
            tone="accent"
            title="Crossed 10,000 km with FINN"
            detail="You've saved an estimated 1,600 kg CO₂ vs. a petrol equivalent"
            timestamp="2 weeks ago"
            cta="See carbon passport"
          />
        </div>
      </section>
    </div>
  );
}

function Row({
  label,
  value,
  good,
}: {
  label: string;
  value: string;
  good?: boolean;
}) {
  return (
    <div className="flex justify-between py-1 border-b last:border-0 dark:border-ink-800 border-finn-grey100">
      <span className="dark:text-ink-400 text-finn-grey600">{label}</span>
      <span className={good ? "text-signal-green" : "dark:text-ink-100 text-finn-ink"}>
        {value}
      </span>
    </div>
  );
}

type Tone = "accent" | "green" | "blue" | "amber";

const toneStyles: Record<
  Tone,
  { iconBg: string; iconText: string; badgeBg: string; badgeText: string; pulseBg: string }
> = {
  accent: {
    iconBg: "bg-accent/15 dark:bg-accent/20",
    iconText: "text-accent",
    badgeBg: "bg-accent/10 dark:bg-accent/15",
    badgeText: "text-accent",
    pulseBg: "bg-accent",
  },
  green: {
    iconBg: "bg-signal-green/10 dark:bg-signal-green/15",
    iconText: "text-signal-green",
    badgeBg: "bg-signal-green/10",
    badgeText: "text-signal-green",
    pulseBg: "bg-signal-green",
  },
  blue: {
    iconBg: "bg-signal-blue/10 dark:bg-signal-blue/15",
    iconText: "text-signal-blue",
    badgeBg: "bg-signal-blue/10",
    badgeText: "text-signal-blue",
    pulseBg: "bg-signal-blue",
  },
  amber: {
    iconBg: "bg-signal-amber/10 dark:bg-signal-amber/15",
    iconText: "text-signal-amber",
    badgeBg: "bg-signal-amber/10",
    badgeText: "text-signal-amber",
    pulseBg: "bg-signal-amber",
  },
};

function ActivityCard({
  icon,
  category,
  tone,
  title,
  detail,
  timestamp,
  pulse,
  cta,
}: {
  icon: string;
  category: string;
  tone: Tone;
  title: string;
  detail: string;
  timestamp: string;
  pulse?: boolean;
  cta?: string;
}) {
  const t = toneStyles[tone];
  return (
    <div
      className="group relative flex items-start gap-4 p-4 rounded-xl border transition-all
        dark:border-ink-800/60 dark:hover:border-ink-700 dark:hover:bg-ink-800/40
        border-finn-grey100 hover:border-finn-grey200 hover:bg-finn-grey50"
    >
      {/* Icon tile */}
      <div
        className={`relative shrink-0 w-11 h-11 rounded-xl grid place-items-center text-lg ${t.iconBg} ${t.iconText}`}
      >
        <span>{icon}</span>
        {pulse && (
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${t.pulseBg} opacity-75`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${t.pulseBg}`}
            />
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span
            className={`text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full ${t.badgeBg} ${t.badgeText}`}
          >
            {category}
          </span>
          <span className="text-[11px] dark:text-ink-400 text-finn-grey400">
            {timestamp}
          </span>
        </div>
        <div className="text-sm font-medium dark:text-ink-50 text-finn-ink">
          {title}
        </div>
        <div className="text-xs dark:text-ink-400 text-finn-grey600 mt-0.5 leading-relaxed">
          {detail}
        </div>
        {cta && (
          <button className="mt-2 text-xs font-medium text-accent hover:underline inline-flex items-center gap-1">
            {cta}
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </button>
        )}
      </div>

      {/* Chevron affordance */}
      <div className="shrink-0 self-center dark:text-ink-500 text-finn-grey400 opacity-0 group-hover:opacity-100 transition-opacity">
        ›
      </div>
    </div>
  );
}
