"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

const tools = [
  { name: "Learning Hub", desc: "Lessons, Workbooks, and Study Plan Generators.", icon: "📚" },
  { name: "Creative Hub", desc: "Tools for generating assignments and creative content safely.", icon: "🎨" },
  { name: "Project Hub", desc: "Assessment evaluators and personalized learning paths.", icon: "🚀" },
  { name: "Discovery Hub", desc: "Safe research environments for student exploration.", icon: "🔍" },
];

export default function ZionPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-8 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-emerald-500 text-xs font-bold tracking-widest uppercase italic">Zion AI Hub</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 italic">
            30+ AI TOOLS. <br/><span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent underline decoration-4 underline-offset-[12px] decoration-emerald-500/30">ALL IN ONE PLACE.</span>
          </h1>
          <p className="max-w-3xl text-lg md:text-2xl text-zinc-400 font-medium mb-12 leading-relaxed">
            Zion is the ultimate AI learning hub for K12. A safe, curated ecosystem to help 
            students discover, research, and create like never before.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link href="#contact" className="px-10 py-5 rounded-3xl bg-emerald-600 text-white font-black text-xl hover:bg-emerald-500 transition-all shadow-lg hover:shadow-emerald-500/20 hover:scale-105 active:scale-95">
              Explore All Tools
            </Link>
            <Link href="#pricing" className="px-10 py-5 rounded-3xl bg-zinc-900 border border-zinc-700 text-white font-black text-xl hover:bg-zinc-800 transition-all">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Grid Section */}
      <section className="py-24 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tools.map((t, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-zinc-950/50 border border-zinc-800 hover:border-emerald-500/50 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
                <div className="text-5xl mb-12">{t.icon}</div>
                <h3 className="text-2xl font-black mb-6 group-hover:text-emerald-400 transition-colors uppercase italic">{t.name}</h3>
                <p className="text-zinc-400 text-lg leading-snug font-medium mb-8">
                  {t.desc}
                </p>
                <div className="relative w-full h-[2px] bg-zinc-900 overflow-hidden">
                   <div className="absolute top-0 left-0 h-full w-24 bg-emerald-500 animate-slide-infinite" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Screenshot */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative z-10 w-full max-w-5xl mx-auto rounded-[3rem] overflow-hidden border border-zinc-800 shadow-[0_0_100px_rgba(16,185,129,0.1)]">
             <img 
               src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698b005afc4ac853a29b236a_131e29985dff56d505a5dd88d9ddbadd_newhome%20zion.png" 
               alt="Zion Admin Dashboard" 
               className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity"
             />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800 text-center text-zinc-500 text-sm">
        <p>&copy; 2026 AI Ready School. All rights reserved.</p>
      </footer>
    </main>
  );
}
