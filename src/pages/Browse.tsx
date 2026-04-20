import { useMemo, useState } from "react";
import { cars, type Car } from "../data/cars";
import { CarImage } from "../components/CarImage";
import { euro } from "../lib/format";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const filterOptions = [
  { id: "all", label: "All" },
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "hatch", label: "Hatch" },
  { id: "coupe", label: "Coupe" },
  { id: "van", label: "Van" },
] as const;

type FilterId = (typeof filterOptions)[number]["id"];

export default function Browse() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [sort, setSort] = useState<"price" | "range" | "power">("price");

  const visible = useMemo(() => {
    const list = filter === "all" ? cars : cars.filter((c) => c.shape === filter);
    const sorted = [...list];
    if (sort === "price") sorted.sort((a, b) => a.pricePerMonth - b.pricePerMonth);
    if (sort === "range") sorted.sort((a, b) => b.range - a.range);
    if (sort === "power") sorted.sort((a, b) => b.horsepower - a.horsepower);
    return sorted;
  }, [filter, sort]);

  return (
    <div className="px-5 md:px-10 py-8 md:py-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400 mb-1">
          Fleet
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tightest">
          Browse all available cars
        </h1>
        <p className="dark:text-ink-300 text-finn-grey600 mt-2">
          {cars.length} models ready for subscription. All prices all-in —
          insurance, registration, maintenance included.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex gap-1.5 overflow-x-auto">
          {filterOptions.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-colors whitespace-nowrap ${
                filter === f.id
                  ? "bg-accent text-ink-950 font-medium"
                  : "dark:bg-ink-900 dark:text-ink-300 dark:hover:text-ink-100 dark:border-ink-800 bg-white text-finn-grey600 hover:text-finn-ink border border-finn-grey100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm dark:text-ink-400 text-finn-grey600">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="rounded-md px-2.5 py-1.5 text-sm focus:outline-none border
              dark:bg-ink-900 dark:border-ink-800 dark:text-ink-100
              bg-white border-finn-grey100 text-finn-ink"
          >
            <option value="price">Lowest price</option>
            <option value="range">Longest range</option>
            <option value="power">Most power</option>
          </select>
        </label>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((car, i) => (
          <CarCard key={car.id} car={car} index={i} />
        ))}
      </div>
    </div>
  );
}

function CarCard({ car, index }: { car: Car; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        to={`/car/${car.id}`}
        className="group block rounded-2xl border overflow-hidden hover:shadow-card transition-all
          dark:border-ink-800 dark:bg-ink-900/40 dark:hover:border-ink-700
          border-finn-grey100 bg-white hover:border-finn-grey200"
      >
        <div className="h-52 relative overflow-hidden dark:bg-gradient-to-br dark:from-ink-900 dark:to-ink-950 bg-finn-grey50">
          <CarImage car={car} />
          <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full backdrop-blur-sm text-[10px] uppercase tracking-widest text-accent border border-accent/30
            dark:bg-ink-950/80 bg-white/80">
            {car.type}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="font-display text-lg font-semibold tracking-tight">
              {car.make}
            </h3>
            <div className="text-accent font-semibold">
              {euro(car.pricePerMonth)}
              <span className="dark:text-ink-400 text-finn-grey400 text-xs font-normal">/mo</span>
            </div>
          </div>
          <div className="text-sm dark:text-ink-300 text-finn-grey600 mb-4">{car.model}</div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <Spec label="Range" value={`${car.range} km`} />
            <Spec label="0–100" value={`${car.acceleration}s`} />
            <Spec label="Seats" value={`${car.seats}`} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md px-2 py-1.5 dark:bg-ink-800/60 bg-finn-grey50">
      <div className="dark:text-ink-400 text-finn-grey400 uppercase tracking-widest text-[9px]">
        {label}
      </div>
      <div className="dark:text-ink-100 text-finn-ink font-medium">{value}</div>
    </div>
  );
}
