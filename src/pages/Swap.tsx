import { Link } from "react-router-dom";
import { cars } from "../data/cars";
import { CarImage } from "../components/CarImage";
import { useActiveCar, useGarage } from "../store/useGarage";
import { euro } from "../lib/format";
import { motion } from "framer-motion";

export default function Swap() {
  const current = useActiveCar();
  const { totalKmDriven } = useGarage();

  const recommended = cars
    .filter((c) => c.id !== current.id)
    .slice(0, 3);

  return (
    <div className="px-5 md:px-10 py-8 md:py-12 max-w-6xl mx-auto">
      <div className="mb-10">
        <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1">
          Swap your car
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tightest">
          Ready for something new?
        </h1>
        <p className="dark:text-ink-300 text-finn-grey600 mt-2 max-w-2xl">
          Your current subscription is eligible for a swap. Pick a new car and
          we'll schedule the exchange at your door — zero paperwork. Your
          seat / mirror / climate preferences transfer automatically.
        </p>
      </div>

      <section className="rounded-2xl border p-6 md:p-8 mb-10
        dark:border-ink-800 dark:bg-ink-900/40
        border-finn-grey100 bg-white">
        <div className="flex items-baseline justify-between mb-5">
          <h3 className="font-display text-lg font-semibold">
            Currently driving
          </h3>
          <div className="text-xs dark:text-ink-400 text-finn-grey600">
            {totalKmDriven.toLocaleString("en-DE")} km on the clock
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-1 h-44 rounded-xl border overflow-hidden
            dark:bg-gradient-to-br dark:from-ink-900 dark:to-ink-950 dark:border-ink-800
            bg-finn-grey50 border-finn-grey100">
            <CarImage car={current} />
          </div>
          <div className="md:col-span-2">
            <div className="font-display text-2xl font-semibold tracking-tightest">
              {current.make} {current.model}
            </div>
            <div className="dark:text-ink-400 text-finn-grey600 text-sm mt-1">
              {euro(current.pricePerMonth)}/mo · {current.range} km range ·{" "}
              {current.seats} seats
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h3 className="font-display text-xl font-semibold">
            Picked for you
          </h3>
          <Link to="/browse" className="text-sm text-accent hover:underline">
            See full fleet →
          </Link>
        </div>
        <p className="text-sm dark:text-ink-400 text-finn-grey600 mb-6">
          Based on your driving pattern ({Math.round(totalKmDriven / 60)} km /
          day avg) and seating needs.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {recommended.map((car, i) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/car/${car.id}`}
                className="block rounded-2xl border overflow-hidden hover:shadow-card transition-all
                  dark:border-ink-800 dark:bg-ink-900/40 dark:hover:border-ink-700
                  border-finn-grey100 bg-white hover:border-finn-grey200"
              >
                <div className="h-44 overflow-hidden
                  dark:bg-gradient-to-br dark:from-ink-900 dark:to-ink-950
                  bg-finn-grey50">
                  <CarImage car={car} />
                </div>
                <div className="p-5">
                  <div className="text-[10px] uppercase tracking-widest text-accent mb-2">
                    Recommended
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="font-display text-lg font-semibold">
                        {car.make}
                      </div>
                      <div className="text-sm dark:text-ink-300 text-finn-grey600">{car.model}</div>
                    </div>
                    <div className="text-accent font-semibold text-sm">
                      {euro(car.pricePerMonth)}
                      <span className="dark:text-ink-400 text-finn-grey400 text-xs font-normal">
                        /mo
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs dark:text-ink-400 text-finn-grey600">
                    Delivered in {car.deliveryDays} days · {car.range} km range
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
