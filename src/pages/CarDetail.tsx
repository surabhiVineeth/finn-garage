import { useParams, Link, useNavigate } from "react-router-dom";
import { getCarById } from "../data/cars";
import { CarImage } from "../components/CarImage";
import { CostBreakdown } from "../components/CostBreakdown";
import { useGarage } from "../store/useGarage";
import { euro } from "../lib/format";
import { motion } from "framer-motion";
import { useState } from "react";

export default function CarDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const car = id ? getCarById(id) : undefined;
  const { setActiveCar, subscriptionTerm, setSubscriptionTerm } = useGarage();
  const [confirming, setConfirming] = useState(false);

  if (!car) {
    return (
      <div className="p-10 text-center">
        <h2 className="font-display text-xl mb-2">Car not found</h2>
        <Link to="/browse" className="text-accent underline">
          Back to fleet
        </Link>
      </div>
    );
  }

  const subscribe = () => {
    setActiveCar(car.id);
    setConfirming(true);
    setTimeout(() => navigate("/"), 1400);
  };

  return (
    <div className="px-5 md:px-10 py-8 md:py-12 max-w-7xl mx-auto">
      <Link
        to="/browse"
        className="text-sm dark:text-ink-400 dark:hover:text-ink-100 text-finn-grey600 hover:text-finn-ink mb-6 inline-flex items-center gap-1"
      >
        ← Back to fleet
      </Link>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-3 rounded-2xl border overflow-hidden h-[380px] md:h-[520px]
            dark:border-ink-800 dark:bg-ink-900/40
            border-finn-grey100 bg-finn-grey50"
        >
          <CarImage car={car} priority showCredit />
        </motion.div>

        <div className="lg:col-span-2">
          <div className="text-[11px] uppercase tracking-widest text-accent mb-2">
            {car.type} · Available in {car.deliveryDays} days
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tightest">
            {car.make}
          </h1>
          <h2 className="font-display text-xl md:text-2xl dark:text-ink-300 text-finn-grey600 mt-1">
            {car.model}
          </h2>
          <p className="text-sm dark:text-ink-300 text-finn-grey600 mt-4 leading-relaxed">
            {car.description}
          </p>

          <div className="mt-6">
            <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-2">
              Subscription term
            </div>
            <div className="flex gap-2">
              {[6, 12].map((t) => (
                <button
                  key={t}
                  onClick={() => setSubscriptionTerm(t as 6 | 12)}
                  className={`flex-1 py-3 rounded-lg text-sm border transition-colors ${
                    subscriptionTerm === t
                      ? "dark:bg-ink-100 dark:text-ink-950 dark:border-ink-100 bg-finn-ink text-white border-finn-ink font-semibold"
                      : "dark:bg-ink-900 dark:text-ink-200 dark:border-ink-800 dark:hover:border-ink-600 bg-white text-finn-ink border-finn-grey100 hover:border-finn-grey200"
                  }`}
                >
                  {t} months
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border p-5
            dark:border-ink-800 dark:bg-ink-900/70
            border-finn-grey100 bg-white">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400">
                  All-inclusive
                </div>
                <div className="font-display text-3xl font-semibold tracking-tightest mt-1">
                  {euro(car.pricePerMonth)}
                  <span className="dark:text-ink-400 text-finn-grey400 text-base font-normal">
                    /month
                  </span>
                </div>
              </div>
              <div className="text-right text-xs dark:text-ink-400 text-finn-grey600 leading-relaxed">
                Insurance ✓<br />
                Registration ✓<br />
                Maintenance ✓
              </div>
            </div>
            <button
              onClick={subscribe}
              disabled={confirming}
              className="w-full mt-5 bg-accent hover:bg-accent-soft disabled:bg-signal-green disabled:text-ink-950 transition-colors text-ink-950 font-semibold py-3.5 rounded-lg"
            >
              {confirming ? "Confirmed · Redirecting…" : "Subscribe to this car →"}
            </button>
          </div>

          <div className="mt-4">
            <CostBreakdown pricePerMonth={car.pricePerMonth} />
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h3 className="font-display text-xl font-semibold mb-5">Specifications</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SpecCell label="Range" value={`${car.range} km`} />
          <SpecCell label="0–100 km/h" value={`${car.acceleration}s`} />
          <SpecCell label="Top speed" value={`${car.topSpeed} km/h`} />
          <SpecCell label="Power" value={`${car.horsepower} hp`} />
          <SpecCell label="Seats" value={`${car.seats}`} />
          <SpecCell label="Drivetrain" value={car.type} />
          <SpecCell label="Delivery" value={`${car.deliveryDays} days`} />
          <SpecCell
            label="CO₂ saved / mo"
            value={`${car.co2SavedKgPerMonth} kg`}
            accent
          />
        </div>
      </section>
    </div>
  );
}

function SpecCell({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border p-5
      dark:border-ink-800 dark:bg-ink-900/40
      border-finn-grey100 bg-white">
      <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1.5">
        {label}
      </div>
      <div
        className={`font-display text-xl font-semibold tracking-tight ${
          accent ? "text-accent" : "dark:text-ink-50 text-finn-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
