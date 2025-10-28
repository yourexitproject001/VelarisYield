import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Wallet, Cpu, TrendingUp, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Wallet,
    title: "Connect Your Wallet",
    description: "Link your Solana wallet in seconds. No registration or KYC required.",
  },
  {
    icon: Cpu,
    title: "AI Analyzes Opportunities",
    description: "Our autonomous system scans hundreds of protocols to find optimal yields.",
  },
  {
    icon: TrendingUp,
    title: "Auto-Optimize Returns",
    description: "Smart contracts automatically execute the best strategies for your portfolio.",
  },
  {
    icon: CheckCircle2,
    title: "Track & Compound",
    description: "Watch your yields grow with automatic compounding and real-time analytics.",
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Start earning optimized yields in four simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
              data-testid={`step-${index + 1}`}
            >
              <div className="text-center">
                <div className="relative inline-flex mb-6">
                  <div className="absolute inset-0 bg-[#191F99] blur-xl opacity-50" />
                  <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#191F99] to-[#2D35CC] flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#191F99] flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#191F99] to-transparent -translate-x-4" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
