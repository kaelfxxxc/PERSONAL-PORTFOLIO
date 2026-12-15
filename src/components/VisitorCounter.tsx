import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye } from "lucide-react";
import { incrementVisitorCount, getVisitorCount } from "../lib/visitor";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const digits = useRef<number[]>([]);

  useEffect(() => {
    incrementVisitorCount().then(setCount);

    const interval = setInterval(() => {
      getVisitorCount().then((c) => setCount((prev) => (prev !== c ? c : prev)));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  if (count === null) return null;

  const newDigits = String(count).split("").map(Number);
  const prevDigits = digits.current;
  digits.current = newDigits;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-40 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs sm:text-sm text-zinc-400"
      >
        <Eye size={12} className="text-violet-400 sm:size-[14px]" />
        <div className="flex items-center">
          <span className="text-white font-medium tabular-nums">
            {newDigits.map((digit, i) => {
              const prev = prevDigits[i];
              const key = `${i}-${digit}`;
              if (prevDigits.length !== newDigits.length || prev !== digit) {
                return (
                  <motion.span
                    key={key}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block"
                  >
                    {digit}
                  </motion.span>
                );
              }
              return <span key={key}>{digit}</span>;
            })}
          </span>
        </div>
        <span>
          visitor{count !== 1 ? "s" : ""}
        </span>
      </motion.div>
    </AnimatePresence>
  );
}