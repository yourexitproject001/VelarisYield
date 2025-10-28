import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const metrics = [
  { label: "Daily Active Users", value: 3022, suffix: "M", prefix: "" },
  { label: "Finality Time", value: 1.875, suffix: "s", prefix: "" },
  { label: "Total Value Locked", value: 8.765, suffix: "B", prefix: "$" },
  { label: "Gas Fee", value: 0.009944, suffix: "", prefix: "$" },
  { label: "Trading Volume", value: 19.821, suffix: "B", prefix: "$" },
];

function AnimatedCounter({ value, prefix = "", suffix = "", inView }: { value: number; prefix?: string; suffix?: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, inView]);

  const displayValue = count < 10 ? count.toFixed(3) : count < 100 ? count.toFixed(2) : count.toFixed(0);
  
  return (
    <span>
      {prefix}{displayValue}{suffix}
    </span>
  );
}

export function MetricsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Proven Scale, Real Adoption
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
              data-testid={`metric-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#191F99] to-[#2D35CC] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur" />
              <div className="relative bg-[hsl(220_13%_8%)] border border-[#191F99]/20 rounded-lg p-6 md:p-8 hover:border-[#191F99]/40 transition-all">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  <AnimatedCounter {...metric} inView={isInView} />
                </div>
                <div className="text-sm text-gray-500">{metric.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center max-w-4xl mx-auto"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Why Choose VelarisX402?
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed">
            VelarisX402 combines cutting-edge artificial intelligence with deep DeFi expertise and x402 internet-native payment protocol to deliver
            autonomous yield optimization on Solana. Our platform continuously analyzes market
            conditions, executes optimal strategies, and compounds your returns—all while you sleep.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
