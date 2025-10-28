import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Cpu, Network, Layers, Activity } from "lucide-react";

const demoIcons = [
  { Icon: Cpu, label: "Smart Contracts", description: "Automated execution" },
  { Icon: Network, label: "Multi-Protocol", description: "Diversified strategies" },
  { Icon: Layers, label: "Layer Optimization", description: "Gas efficiency" },
  { Icon: Activity, label: "Real-time Monitor", description: "24/7 tracking" },
];

export function InteractiveDemoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-gradient-to-b from-black via-[#191F99]/5 to-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 md:mb-6">
            Autonomous Yield Optimization
          </h2>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            Experience the power of AI-driven yield strategies
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto px-4">
          <div className="relative h-72 md:h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-radial from-[#191F99]/20 via-transparent to-transparent" />
            
            {demoIcons.map((item, index) => {
              const angle = (index * (Math.PI * 2)) / demoIcons.length;
              const radius = isMobile ? 100 : 180;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? {
                    opacity: 1,
                    scale: hoveredIndex === index ? 1.2 : 1,
                    x: x,
                    y: y,
                  } : {}}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                    scale: { duration: 0.3 }
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="absolute group cursor-pointer"
                  data-testid={`demo-icon-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#191F99] blur-2xl opacity-0 group-hover:opacity-60 transition-opacity" />
                    <div className="relative w-16 h-16 md:w-24 md:h-24 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#191F99] to-[#2D35CC] flex items-center justify-center border border-[#191F99]/50">
                      <item.Icon className="w-8 h-8 md:w-12 md:h-12 text-white" />
                    </div>
                  </div>
                  
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-center whitespace-nowrap"
                    >
                      <div className="text-white font-semibold mb-1">{item.label}</div>
                      <div className="text-gray-400 text-sm">{item.description}</div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative z-10 text-center"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#191F99] to-[#2D35CC] flex items-center justify-center">
                <div className="text-2xl md:text-3xl font-bold text-white">AI</div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 max-w-3xl mx-auto">
            Our AI core continuously analyzes market conditions, protocol performance, and risk factors
            to execute optimal yield strategies across multiple DeFi protocols on Solana using x402 payment protocol.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
