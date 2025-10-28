import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Zap, TrendingUp, Shield, BarChart3, ChevronRight } from "lucide-react";

export function HeroSection() {
  const floatingIcons = [
    { Icon: Zap, delay: 0, x: -100, y: -50 },
    { Icon: TrendingUp, delay: 0.2, x: 100, y: -30 },
    { Icon: Shield, delay: 0.4, x: -80, y: 80 },
    { Icon: BarChart3, delay: 0.6, x: 120, y: 60 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#191F99]/10 via-transparent to-transparent" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
        {floatingIcons.map(({ Icon, delay, x, y }, index) => (
          <motion.div
            key={index}
            className="absolute top-1/2 left-1/2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.1, 1],
              x: [x, x + 20, x],
              y: [y, y - 20, y],
              rotate: [0, 360],
            }}
            transition={{
              duration: 10,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon className="w-24 h-24 text-[#191F99]" />
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Your Autonomous
            <br />
            <span className="bg-gradient-to-r from-[#191F99] to-[#2D35CC] bg-clip-text text-transparent">
              Yield Partner
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto"
        >
          Maximize your returns on Solana with AI-powered yield optimization and x402 internet-native payment protocol.
          Let our autonomous system work 24/7 to find the best opportunities for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            className="bg-[#191F99] text-white px-8 py-6 text-lg group"
            data-testid="button-get-started-hero"
          >
            Get Started
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-white px-8 py-6 text-lg"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {[
            { label: "APY", value: "127%", color: "text-green-400" },
            { label: "TVL", value: "$24M", color: "text-blue-400" },
            { label: "Users", value: "15K+", color: "text-purple-400" },
            { label: "Chains", value: "Solana", color: "text-yellow-400" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              data-testid={`stat-${stat.label.toLowerCase()}`}
            >
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
