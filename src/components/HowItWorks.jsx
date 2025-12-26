import { UserPlus, Wallet, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: <UserPlus className="w-8 h-8 text-white" />,
    title: "Create an Account",
    description:
      "Sign up in seconds with just your email. No long forms or hidden fees.",
    color: "bg-blue-500",
  },
  {
    icon: <Wallet className="w-8 h-8 text-white" />,
    title: "Connect Wallet",
    description:
      "Link your bank account or crypto wallet to deposit funds securely.",
    color: "bg-purple-500",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-white" />,
    title: "Start Trading",
    description:
      "Buy and sell 100+ cryptocurrencies with the lowest fees in the market.",
    color: "bg-green-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="learn" className="py-24 bg-white dark:bg-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Get started in <span className="text-primary">3 minutes</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            We stripped away the complexity. Here is the fastest path from zero
            to crypto portfolio.
          </p>
        </div>

        {/* Steps Container */}
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-100 dark:bg-slate-800 -z-10"></div>

          {steps.map((step, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Step Number Badge */}
              <div
                className={`w-24 h-24 rounded-2xl ${step.color} shadow-xl shadow-blue-500/20 flex items-center justify-center mb-8 rotate-3 group-hover:rotate-6 transition-transform duration-300`}
              >
                {step.icon}

                {/* Number Indicator */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-white dark:bg-slate-800 rounded-full border-4 border-gray-50 dark:border-dark flex items-center justify-center font-bold text-slate-900 dark:text-white text-sm">
                  {index + 1}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {step.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            Create Free Account <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
