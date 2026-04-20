import { motion } from "framer-motion";
import { AnimatedNumber } from "../components/Stat";
import { useGarage } from "../store/useGarage";

type Journey = {
  start: string;
  end: string;
  car: string;
  months: number;
  co2Saved: number;
};

const journeys: Journey[] = [
  { start: "Jan 2025", end: "Jun 2025", car: "Polestar 2 LR DM", months: 6, co2Saved: 906 },
  { start: "Jul 2025", end: "Jan 2026", car: "VW ID. Buzz Pro", months: 6, co2Saved: 990 },
  { start: "Feb 2026", end: "Present", car: "Tesla Model 3 LR", months: 2, co2Saved: 284 },
];

export default function CarbonPassport() {
  const { totalKmDriven } = useGarage();
  const totalCO2 = journeys.reduce((s, j) => s + j.co2Saved, 0);
  const totalMonths = journeys.reduce((s, j) => s + j.months, 0);

  // 1 tree sequesters ~22 kg CO2 / year
  const treesEquivalent = Math.round((totalCO2 / 22) * 10) / 10;
  // avg flight AMS→BER ~ 165 kg CO2 per seat
  const flightsEquivalent = Math.round(totalCO2 / 165);

  return (
    <div className="px-5 md:px-10 py-8 md:py-12 max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1">
          Carbon Passport
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tightest">
          Your FINN climate impact, in receipts.
        </h1>
        <p className="dark:text-ink-300 text-finn-grey600 mt-2 max-w-2xl">
          Every kilometre you drive in a FINN EV is a kilometre <em>not</em>{" "}
          driven in a petrol car. Here's the difference you've made.
        </p>
      </div>

      {/* Passport card — designed to be shareable */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-3xl p-8 md:p-12 mb-10 overflow-hidden
          bg-gradient-to-br from-ink-900 via-ink-900 to-ink-950
          border border-ink-800 shadow-2xl"
      >
        {/* Decorative mesh */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(600px 400px at 85% 10%, rgba(196,255,61,0.25), transparent 60%), radial-gradient(500px 300px at 10% 90%, rgba(52,211,153,0.2), transparent 60%)",
          }}
        />

        <div className="relative">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-accent mb-2">
                FINN · Carbon Passport
              </div>
              <div className="font-display text-xl text-ink-100">
                Surabhi Vineeth
              </div>
              <div className="text-xs text-ink-400 mt-0.5">
                Passport No. FN-2026-0847 · Since Jan 2025
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/40 grid place-items-center">
              <span className="text-accent text-xl">✦</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <HeroStat
              value={totalCO2}
              label="kg CO₂ avoided"
              accent
              big
            />
            <HeroStat value={totalKmDriven} label="km driven in EVs" />
            <HeroStat value={totalMonths} label="months with FINN" />
          </div>

          <div className="border-t border-ink-800 pt-6">
            <div className="text-[10px] uppercase tracking-[0.25em] text-ink-400 mb-4">
              That's the equivalent of
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <Equivalent emoji="🌳" value={`${treesEquivalent} trees`} label="absorbing CO₂ for a year" />
              <Equivalent emoji="✈️" value={`${flightsEquivalent} flights`} label="Amsterdam → Berlin" />
              <Equivalent emoji="🏡" value={`${Math.round(totalCO2 / 2.3)} days`} label="of average UK home energy" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Share actions */}
      <div className="flex flex-wrap gap-3 mb-12">
        <button className="bg-accent hover:bg-accent-soft text-ink-950 font-semibold px-5 py-2.5 rounded-lg text-sm">
          Share to LinkedIn
        </button>
        <button className="dark:bg-ink-800 dark:hover:bg-ink-700 dark:text-ink-100 bg-finn-grey50 hover:bg-finn-grey100 text-finn-ink font-medium px-5 py-2.5 rounded-lg text-sm border dark:border-ink-700 border-finn-grey100">
          Download passport (PNG)
        </button>
        <button className="dark:bg-ink-800 dark:hover:bg-ink-700 dark:text-ink-100 bg-finn-grey50 hover:bg-finn-grey100 text-finn-ink font-medium px-5 py-2.5 rounded-lg text-sm border dark:border-ink-700 border-finn-grey100">
          Copy link
        </button>
      </div>

      {/* Timeline */}
      <section>
        <h2 className="font-display text-xl font-semibold mb-5">
          Your FINN journey
        </h2>
        <div className="space-y-4">
          {journeys.map((j, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl p-5 border dark:border-ink-800 dark:bg-ink-900/40 border-finn-grey100 bg-white flex items-center gap-5"
            >
              <div className="w-2 h-12 rounded-full bg-accent shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <div className="font-display text-lg font-semibold">
                    {j.car}
                  </div>
                  <div className="text-xs dark:text-ink-400 text-finn-grey600">
                    {j.start} → {j.end}
                  </div>
                </div>
                <div className="text-xs dark:text-ink-400 text-finn-grey600 mt-0.5">
                  {j.months} month{j.months > 1 ? "s" : ""} subscribed
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400">
                  CO₂ saved
                </div>
                <div className="font-display text-xl font-semibold text-accent">
                  {j.co2Saved} kg
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Methodology note */}
      <div className="mt-10 text-xs dark:text-ink-400 text-finn-grey400 leading-relaxed max-w-2xl">
        <strong>Methodology:</strong> CO₂ savings calculated vs. an equivalent
        petrol vehicle at 160 g CO₂/km (EU fleet average 2024), based on your
        actual mileage. Grid emissions for EV charging factored at DE grid
        intensity. Verified annually by South Pole.
      </div>
    </div>
  );
}

function HeroStat({
  value,
  label,
  accent,
  big,
}: {
  value: number;
  label: string;
  accent?: boolean;
  big?: boolean;
}) {
  return (
    <div>
      <div
        className={`font-display font-semibold tracking-tightest ${
          big ? "text-5xl md:text-6xl" : "text-3xl md:text-4xl"
        } ${accent ? "text-accent" : "text-ink-50"}`}
      >
        <AnimatedNumber value={value} />
      </div>
      <div className="text-xs uppercase tracking-widest text-ink-400 mt-2">
        {label}
      </div>
    </div>
  );
}

function Equivalent({ emoji, value, label }: { emoji: string; value: string; label: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-2xl">{emoji}</div>
      <div>
        <div className="text-ink-100 font-medium">{value}</div>
        <div className="text-xs text-ink-400 mt-0.5">{label}</div>
      </div>
    </div>
  );
}
