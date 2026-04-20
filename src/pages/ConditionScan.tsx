import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveCar } from "../store/useGarage";
import { CarImage } from "../components/CarImage";
import { euro } from "../lib/format";

type Zone = {
  id: string;
  label: string;
  x: number;
  y: number;
  severity: "none" | "wear" | "minor" | "chargeable";
  finding: string;
  charge: number;
};

const ZONES: Zone[] = [
  { id: "fl-bumper", label: "Front bumper", x: 18, y: 62, severity: "wear", finding: "Light scuff — within wear policy", charge: 0 },
  { id: "bonnet", label: "Bonnet", x: 34, y: 40, severity: "none", finding: "No issues detected", charge: 0 },
  { id: "fl-door", label: "Driver door", x: 50, y: 58, severity: "minor", finding: "Small stone chip (< 3mm)", charge: 0 },
  { id: "rear-door", label: "Rear door", x: 66, y: 58, severity: "none", finding: "No issues detected", charge: 0 },
  { id: "rear-quarter", label: "Rear quarter panel", x: 82, y: 54, severity: "chargeable", finding: "Scratch > 8cm — chargeable", charge: 180 },
  { id: "wheels", label: "Wheels", x: 75, y: 82, severity: "none", finding: "No kerb damage", charge: 0 },
];

const severityColor: Record<Zone["severity"], string> = {
  none: "bg-signal-green",
  wear: "bg-accent",
  minor: "bg-signal-blue",
  chargeable: "bg-signal-amber",
};

type Stage = "idle" | "scanning" | "results";

export default function ConditionScan() {
  const car = useActiveCar();
  const [stage, setStage] = useState<Stage>("idle");
  const [revealedZones, setRevealedZones] = useState<string[]>([]);
  const [selected, setSelected] = useState<Zone | null>(null);

  const total = ZONES.reduce((sum, z) => sum + z.charge, 0);

  const startScan = () => {
    setStage("scanning");
    setRevealedZones([]);
    ZONES.forEach((z, i) => {
      setTimeout(() => {
        setRevealedZones((r) => [...r, z.id]);
      }, 600 + i * 350);
    });
    setTimeout(() => setStage("results"), 600 + ZONES.length * 350 + 400);
  };

  const reset = () => {
    setStage("idle");
    setRevealedZones([]);
    setSelected(null);
  };

  return (
    <div className="px-5 md:px-10 py-8 md:py-12 max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1">
          Condition Scan · AI-powered
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tightest">
          Know exactly what you'll be charged.
        </h1>
        <p className="dark:text-ink-300 text-finn-grey600 mt-2 max-w-2xl">
          Scan your {car.make} anytime. Our AI compares it to a reference
          library of 50,000+ condition baselines and tells you — in real euros
          — what FINN would charge on return.{" "}
          <strong>No surprises at handover.</strong>
        </p>
      </div>

      <div className="rounded-2xl border dark:border-ink-800 border-finn-grey100 dark:bg-ink-900/40 bg-white overflow-hidden">
        <div className="relative h-[380px] md:h-[480px] bg-finn-grey50 dark:bg-ink-950">
          <CarImage car={car} priority />

          {/* Scanning overlay */}
          <AnimatePresence>
            {stage === "scanning" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 pointer-events-none"
              >
                <motion.div
                  initial={{ top: "0%" }}
                  animate={{ top: "100%" }}
                  transition={{ duration: 2.8, ease: "linear" }}
                  className="absolute left-0 right-0 h-[3px] bg-accent shadow-glow"
                />
                <div className="absolute inset-0 bg-accent/5" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Zone markers */}
          {(stage === "scanning" || stage === "results") &&
            ZONES.map((zone) => {
              const visible = revealedZones.includes(zone.id);
              return (
                <motion.button
                  key={zone.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={visible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  onClick={() => setSelected(zone)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  aria-label={zone.label}
                >
                  <span className={`block w-4 h-4 rounded-full ring-4 ring-white/60 dark:ring-ink-950/60 ${severityColor[zone.severity]}`} />
                  <span className={`absolute inset-0 rounded-full ${severityColor[zone.severity]} opacity-60 animate-ping`} />
                </motion.button>
              );
            })}

          {stage === "idle" && (
            <div className="absolute inset-0 bg-gradient-to-t from-finn-grey50 dark:from-ink-950 to-transparent flex items-end justify-center pb-8">
              <button
                onClick={startScan}
                className="bg-accent hover:bg-accent-soft text-ink-950 font-semibold px-7 py-3 rounded-full shadow-glow"
              >
                Start AI scan →
              </button>
            </div>
          )}
        </div>

        <div className="p-6 md:p-8">
          {stage === "idle" && (
            <div className="grid sm:grid-cols-3 gap-4">
              <HowItWorks n="1" title="Walk around" text="Point your phone at your car — we detect panels automatically." />
              <HowItWorks n="2" title="AI inspects" text="Each panel scanned against our 50k-photo damage baseline." />
              <HowItWorks n="3" title="Live estimate" text="Get a real-euro estimate before your return. Contest anything on the spot." />
            </div>
          )}
          {stage === "scanning" && (
            <div className="text-center py-4">
              <div className="text-sm dark:text-ink-400 text-finn-grey600">
                Scanning {car.make} {car.model}…
              </div>
              <div className="text-xs dark:text-ink-500 text-finn-grey400 mt-1">
                {revealedZones.length} / {ZONES.length} panels analysed
              </div>
            </div>
          )}
          {stage === "results" && (
            <div>
              <div className="flex items-start justify-between gap-6 mb-6">
                <div>
                  <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1">
                    Scan complete
                  </div>
                  <div className="font-display text-2xl font-semibold tracking-tight">
                    {ZONES.filter((z) => z.charge > 0).length === 0
                      ? "You're good — nothing chargeable detected."
                      : "Estimated charge at return"}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400">
                    Total
                  </div>
                  <div
                    className={`font-display text-3xl font-semibold tracking-tightest ${
                      total === 0 ? "text-signal-green" : "text-signal-amber"
                    }`}
                  >
                    {euro(total)}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {ZONES.map((z) => (
                  <button
                    key={z.id}
                    onClick={() => setSelected(z)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left
                      dark:hover:bg-ink-800/60 hover:bg-finn-grey50"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${severityColor[z.severity]}`} />
                    <span className="flex-1 text-sm">{z.label}</span>
                    <span className="text-xs dark:text-ink-400 text-finn-grey600">
                      {z.finding}
                    </span>
                    <span className={`text-sm font-medium w-16 text-right ${z.charge > 0 ? "text-signal-amber" : "dark:text-ink-500 text-finn-grey400"}`}>
                      {z.charge > 0 ? euro(z.charge) : "—"}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={reset}
                  className="sm:flex-1 py-3 rounded-lg font-medium text-sm
                    dark:bg-ink-800 dark:hover:bg-ink-700 dark:text-ink-100
                    bg-finn-grey50 hover:bg-finn-grey100 text-finn-ink"
                >
                  Scan again
                </button>
                <button className="sm:flex-1 py-3 rounded-lg bg-accent hover:bg-accent-soft text-ink-950 font-semibold text-sm">
                  Dispute a finding →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Zone detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-5"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl p-6 border dark:bg-ink-900 dark:border-ink-700 bg-white border-finn-grey100"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className={`w-3 h-3 rounded-full ${severityColor[selected.severity]}`} />
                <h3 className="font-display text-xl font-semibold tracking-tight flex-1">
                  {selected.label}
                </h3>
              </div>
              <p className="text-sm dark:text-ink-300 text-finn-grey600 mb-4">
                {selected.finding}
              </p>
              {selected.charge > 0 ? (
                <div className="rounded-lg p-3 dark:bg-ink-800 bg-finn-grey50 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="dark:text-ink-400 text-finn-grey600">
                      Estimated charge
                    </span>
                    <span className="font-semibold text-signal-amber">
                      {euro(selected.charge)}
                    </span>
                  </div>
                  <div className="text-[11px] dark:text-ink-400 text-finn-grey400 mt-1.5">
                    Based on FINN's condition assessment guideline v2.4 —{" "}
                    <a className="text-accent underline">see policy</a>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg p-3 dark:bg-ink-800 bg-signal-green/10 border border-signal-green/30 text-sm mb-4 text-signal-green">
                  No charge — within FINN's fair wear policy.
                </div>
              )}
              <button
                onClick={() => setSelected(null)}
                className="w-full py-2.5 rounded-lg dark:bg-ink-800 dark:hover:bg-ink-700 bg-finn-grey50 hover:bg-finn-grey100 text-sm font-medium"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HowItWorks({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <div className="w-7 h-7 rounded-full bg-accent text-ink-950 grid place-items-center font-bold text-sm shrink-0">
        {n}
      </div>
      <div>
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs dark:text-ink-400 text-finn-grey600 mt-0.5 leading-relaxed">
          {text}
        </div>
      </div>
    </div>
  );
}
