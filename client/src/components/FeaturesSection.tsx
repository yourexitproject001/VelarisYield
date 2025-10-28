import { motion } from "framer-motion";
import { Zap, Target, Shield, BarChart3, Lock, Sparkles } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Execute yield strategies in milliseconds with our optimized smart contracts on Solana.",
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "AI algorithms identify the most profitable opportunities across DeFi protocols.",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "Audited smart contracts and battle-tested security measures protect your assets.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time dashboards and detailed insights into your yield performance.",
  },
  {
    icon: Lock,
    title: "Non-Custodial",
    description: "You always maintain full control of your funds. Your keys, your crypto.",
  },
  {
    icon: Sparkles,
    title: "Auto-Compound",
    description: "Automatic reinvestment of yields to maximize your compound returns.",
  },
];

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" ref={ref} className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Powerful Features for Maximum Yield
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Everything you need to optimize your DeFi returns, automated and secure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`feature-card-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#191F99] to-[#2D35CC] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                <div className="relative bg-gradient-to-br from-[#191F99]/10 to-[#2D35CC]/10 border border-[#191F99]/20 rounded-lg p-8 hover:border-[#191F99]/40 transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-lg bg-[#191F99]/20 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-[#191F99]" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
