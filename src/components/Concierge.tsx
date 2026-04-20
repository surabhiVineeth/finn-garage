import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useActiveCar, useGarage } from "../store/useGarage";
import { euro, daysFromNow } from "../lib/format";

type Msg = { role: "user" | "ai"; text: string };

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const car = useActiveCar();
  const { subscriptionTerm } = useGarage();

  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: `Hi Surabhi — I'm FINN's AI concierge. I know everything about your ${car.make} ${car.model}. Ask me anything.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking, open]);

  const reply = (userText: string): string => {
    const q = userText.toLowerCase();
    if (q.includes("pickup") || q.includes("drop") || q.includes("return fee")) {
      return `Your pickup & drop-off is included — €0 extra. We book the driver 48h before your return date and confirm the time window here.`;
    }
    if (q.includes("swap") || q.includes("different car")) {
      return `You can swap from month 3 onwards. Head to Swap → pick any available car → we schedule an exchange at your door. Zero paperwork.`;
    }
    if (q.includes("damage") || q.includes("scratch") || q.includes("return")) {
      return `Run a Condition Scan anytime before return. You'll get an AI damage estimate in 30 seconds with photos — no surprises at handover.`;
    }
    if (q.includes("price") || q.includes("cost") || q.includes("included")) {
      return `Your ${euro(car.pricePerMonth)}/month includes: vehicle, full insurance, registration, scheduled maintenance, tyre changes, roadside. Only fuel/electricity is on you.`;
    }
    if (q.includes("mileage") || q.includes("km") || q.includes("allowance")) {
      return `You've got 1,500 km/month — unused km roll over for 2 months. Over-limit is €0.19/km. You're currently at 847/1500 this month.`;
    }
    if (q.includes("extend") || q.includes("longer")) {
      return `Yes — you can extend your subscription in monthly increments right from the app. Confirm by day 25 of your final month.`;
    }
    if (q.includes("end") || q.includes("cancel") || q.includes("deliver")) {
      return `Your subscription ends on ${daysFromNow((subscriptionTerm - 2) * 30)}. We'll email a return checklist 14 days before.`;
    }
    if (q.includes("charge") || q.includes("charging")) {
      return `Your ${car.make} uses a CCS fast charger. Closest public chargers are shown in-car via the nav. Home-charging installation partner discount (€300 off) is in your perks.`;
    }
    if (q.includes("service") || q.includes("maintenance") || q.includes("broken") || q.includes("noise")) {
      return `I'm booking you a free diagnostic call now. A technician will call within 2h. If it's urgent, I'll dispatch a courtesy car — just say "urgent".`;
    }
    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
      return `Hey! Need help with your subscription, your ${car.make}, or something else?`;
    }
    return `I can help with pickup, swaps, damage scans, pricing, mileage, charging, service bookings, and extending your subscription. What would you like to know?`;
  };

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: reply(userMsg) }]);
      setThinking(false);
    }, 700 + Math.random() * 400);
  };

  const suggestions = [
    "What's my pickup fee?",
    "Can I swap my car?",
    "My car made a strange noise",
    "What's included in my price?",
  ];

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close concierge" : "Open concierge"}
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full grid place-items-center shadow-lg
          bg-accent text-ink-950 hover:bg-accent-soft transition-all
          hover:scale-105 active:scale-95"
      >
        <span className="text-xl">{open ? "×" : "✦"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5 z-40 w-[360px] max-w-[calc(100vw-2.5rem)] h-[520px] max-h-[calc(100vh-8rem)] flex flex-col rounded-2xl shadow-2xl border overflow-hidden
              dark:bg-ink-900 dark:border-ink-700
              bg-white border-finn-grey100"
          >
            <div className="px-4 py-3 border-b dark:border-ink-800 border-finn-grey100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent grid place-items-center text-ink-950 font-bold text-sm">
                ✦
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">FINN Concierge</div>
                <div className="text-[11px] dark:text-ink-400 text-finn-grey400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-green animate-pulse-soft" />
                  AI · always on
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-accent text-ink-950 rounded-br-sm"
                        : "dark:bg-ink-800 dark:text-ink-100 bg-finn-grey50 text-finn-ink rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="flex justify-start">
                  <div className="dark:bg-ink-800 bg-finn-grey50 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full dark:bg-ink-400 bg-finn-grey400 animate-pulse-soft" />
                    <span
                      className="w-1.5 h-1.5 rounded-full dark:bg-ink-400 bg-finn-grey400 animate-pulse-soft"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full dark:bg-ink-400 bg-finn-grey400 animate-pulse-soft"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setInput(s);
                      setTimeout(send, 50);
                    }}
                    className="text-[11px] px-2.5 py-1.5 rounded-full border dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-800 border-finn-grey100 text-finn-grey600 hover:bg-finn-grey50 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="p-3 border-t dark:border-ink-800 border-finn-grey100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask the concierge…"
                  className="flex-1 text-sm rounded-lg px-3 py-2 outline-none border transition-colors
                    dark:bg-ink-800 dark:border-ink-700 dark:text-ink-100 dark:focus:border-accent
                    bg-white border-finn-grey100 text-finn-ink focus:border-accent"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="bg-accent hover:bg-accent-soft text-ink-950 font-semibold px-3.5 rounded-lg text-sm disabled:opacity-50"
                >
                  Send
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
