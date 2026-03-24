import { ArrowRight, Lock } from "lucide-react";

export default function CTA() {
  return (
    <section id="demo" className="py-24 md:py-32 px-4 bg-white dark:bg-zinc-950 relative overflow-hidden flex flex-col items-center text-center">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-20 mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-50/50 dark:bg-indigo-900/30 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight leading-[1.1] mb-6 relative z-10 max-w-4xl mx-auto">
        Join the future of education.<br />
        <span className="text-zinc-400 dark:text-zinc-600">Start for free today.</span>
      </h2>

      <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl mx-auto mb-10 relative z-10">
        Setup takes less than 24 hours. Full onboarding and migration included. No credit card required.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
         <button className="px-8 py-4 bg-zinc-900 dark:bg-zinc-50 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-bold rounded-2xl transition-transform hover:-translate-y-1 shadow-lg shadow-zinc-900/20 flex items-center gap-2 group">
            Schedule a Demo <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
         </button>
         <button className="px-8 py-4 border-2 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300 bg-white/50 dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-bold rounded-2xl transition-all">
            Talk to Sales
         </button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-zinc-400 dark:text-zinc-500 font-medium relative z-10">
        <Lock size={14} className="text-emerald-500 dark:text-emerald-400" /> SOC2 Compliant & FERPA Certified
      </div>
    </section>
  );
}
