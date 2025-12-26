import { Shield, Zap, Globe, Smartphone } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
    title: "Lightning Fast",
    description:
      "Executions in milliseconds. Never miss a market movement with our low-latency engine.",
  },
  {
    icon: <Shield className="w-6 h-6 text-blue-500" />,
    title: "Bank-Grade Security",
    description:
      "Your funds are protected by cold storage, multi-sig wallets, and real-time fraud monitoring.",
  },
  {
    icon: <Globe className="w-6 h-6 text-green-500" />,
    title: "Global Access",
    description:
      "Trade from over 150 countries with local currency support and instant withdrawals.",
  },
  {
    icon: <Smartphone className="w-6 h-6 text-purple-500" />,
    title: "Mobile First",
    description:
      "Manage your portfolio on the go with our award-winning mobile application.",
  },
];

export default function Features() {
  return (
    <section
      id="products"
      className="py-24 bg-white dark:bg-dark relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Why leading traders choose{" "}
            <span className="text-primary">NovaFi</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            We've built a platform that combines the speed of centralized
            exchanges with the security of DeFi.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-lg bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
