import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Lock, CheckCircle, FileCheck } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "Audited Smart Contracts",
    description: "Comprehensive security audits by leading firms ensure your funds are protected.",
  },
  {
    icon: Lock,
    title: "Non-Custodial",
    description: "You maintain complete control of your assets at all times. Your keys, your crypto.",
  },
  {
    icon: CheckCircle,
    title: "Transparent",
    description: "Open-source code and real-time on-chain verification of all transactions.",
  },
  {
    icon: FileCheck,
    title: "Battle-Tested",
    description: "Proven reliability with millions in TVL and thousands of active users.",
  },
];

export function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Security You Can Trust
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Built with security and transparency at the core
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {trustFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex gap-6 group"
              data-testid={`trust-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-lg bg-[#191F99]/20 flex items-center justify-center group-hover:bg-[#191F99]/30 transition-colors">
                  <feature.icon className="w-7 h-7 text-[#191F99]" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-[#191F99]/10 to-[#2D35CC]/10 border border-[#191F99]/20"
        >
          <div className="text-center">
            <Shield className="w-16 h-16 text-[#191F99] mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Built for Solana DeFi</h3>
            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
              VelarisX402 is purpose-built for Solana, leveraging x402 internet-native payment protocol along with the network's blazing speed and low costs
              to maximize your yield potential. Our autonomous system works 24/7, monitoring hundreds of protocols
              and executing strategies with precision timing to capture the best opportunities in the Solana ecosystem.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
