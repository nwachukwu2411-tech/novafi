import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary text-sm font-semibold mb-6 border border-blue-100 dark:border-blue-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Live on Mainnet
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
            Trade Crypto <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
              Without Limits.
            </span>
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
            Experience lightning-fast swaps, bank-grade security, and the lowest
            fees in the market. Join 2M+ users today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-full font-semibold transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2">
              Start Trading <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary rounded-full font-semibold transition-all flex items-center justify-center gap-2">
              Download App
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-accent" size={18} /> Audited by
              CertiK
            </div>
            <div className="flex items-center gap-2">
              <Zap className="text-yellow-500" size={18} /> Zero Latency
            </div>
          </div>
        </motion.div>

        {/* Right Side: NEW Abstract Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Main Glass Card - Abstract Chart */}
          <div className="relative z-10 bg-white/10 dark:bg-slate-800/50 backdrop-blur-xl border border-white/20 dark:border-slate-700 p-8 rounded-3xl shadow-2xl transform rotate-[-5deg] hover:rotate-0 transition-all duration-500">
            {/* Header with generic high volume */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                  24h Global Volume
                </p>
                <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-2">
                  $8.4 Billion
                </h3>
              </div>
              <div className="bg-green-500/20 text-green-500 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <TrendingUp size={18} /> +14.2%
              </div>
            </div>

            {/* Abstract SVG Chart */}
            <div className="relative h-48 w-full">
              {/* The Chart Line and Gradient Area */}
              <svg
                viewBox="0 0 100 50"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="chartGradient"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Filled area underneath */}
                <path
                  d="M0 50 L0 35 C15 38, 25 25, 40 28 C55 31, 65 15, 80 18 C90 20, 95 5, 100 2 L100 50 Z"
                  fill="url(#chartGradient)"
                />
                {/* The main line */}
                <path
                  d="M0 35 C15 38, 25 25, 40 28 C55 31, 65 15, 80 18 C90 20, 95 5, 100 2"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Blinking "Live" dot at the end of the chart */}
              <div className="absolute top-0 right-0 -mt-2 -mr-1">
                <span className="relative flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-4 border-white dark:border-slate-800"></span>
                </span>
              </div>
            </div>

            <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-6 font-medium">
              Real-time market activity
            </p>
          </div>

          {/* Floating Decorative Elements behind */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-500 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-2000"></div>
        </motion.div>
      </div>
    </section>
  );
}
