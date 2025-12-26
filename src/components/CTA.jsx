import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-primary dark:bg-blue-600">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 rounded-full bg-blue-400 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 rounded-full bg-indigo-500 blur-3xl opacity-50"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Join the financial revolution.
        </h2>

        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Stop watching from the sidelines. Create your free NovaFi account
          today and get $10 in Bitcoin just for signing up.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full sm:w-96 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:bg-white/20 backdrop-blur-sm transition-all"
          />
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
            Get Started <ArrowRight size={20} />
          </button>
        </div>

        <p className="mt-6 text-sm text-blue-200">
          No credit card required • Cancel anytime
        </p>
      </div>
    </section>
  );
}
