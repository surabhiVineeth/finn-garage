import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { euro } from "../lib/format";

type Props = { pricePerMonth: number };

export function CostBreakdown({ pricePerMonth }: Props) {
  const [open, setOpen] = useState(false);

  // Realistic breakdown ratios for a FINN-style all-inclusive price
  const items = [
    { label: "Vehicle & depreciation", pct: 0.64, note: "Car cost spread over subscription term" },
    { label: "Full insurance", pct: 0.17, note: "Comprehensive + liability, no deductible" },
    { label: "Scheduled maintenance", pct: 0.07, note: "Service, tyres, wear parts" },
    { label: "Registration & taxes", pct: 0.06, note: "License, road tax, fees" },
    { label: "Delivery & pickup", pct: 0.04, note: "Door-to-door, both ways · €0 extra" },
    { label: "Roadside & 24/7 support", pct: 0.02, note: "Anywhere in the EU" },
  ];

  return (
    <div className="rounded-xl border dark:border-ink-800 dark:bg-ink-900/40 border-finn-grey100 bg-white overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-4 text-left"
        aria-expanded={open}
      >
        <div>
          <div className="text-sm font-semibold">What's in your €{pricePerMonth}?</div>
          <div className="text-xs dark:text-ink-400 text-finn-grey600 mt-0.5">
            Every euro, itemised. No hidden fees.
          </div>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="dark:text-ink-400 text-finn-grey600 text-lg"
        >
          ⌄
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 space-y-2.5">
              {items.map((item, i) => {
                const euros = Math.round(pricePerMonth * item.pct);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-[11px] dark:text-ink-400 text-finn-grey600 truncate">
                        {item.note}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 w-[140px]">
                      <div className="flex-1 h-1.5 rounded-full dark:bg-ink-800 bg-finn-grey50 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.pct * 100}%` }}
                          transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                          className="h-full bg-accent"
                        />
                      </div>
                      <div className="w-14 text-right text-sm font-medium">
                        {euro(euros)}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <div className="pt-3 mt-3 border-t dark:border-ink-800 border-finn-grey100 flex items-center justify-between">
                <div className="text-sm dark:text-ink-400 text-finn-grey600">
                  Fuel / electricity
                </div>
                <div className="text-sm italic dark:text-ink-500 text-finn-grey400">
                  You pay as you drive
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
