"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

const components = [
  { name: "Maximus & Maira", desc: "High-performance AI PCs and teaching robots for real-world interaction.", icon: "🤖" },
  { name: "AI Sandbox", desc: "Experiment with machine learning models and IoT safely on local hardware.", icon: "🧪" },
  { name: "Lily & Reachy", desc: "Specialized robotic hardware programmed to teach human-AI interaction.", icon: "🦖" },
  { name: "Prompt Engineering", desc: "Hands-on courses to master the new language of work.", icon: "🗣️" },
];

export default function NeoPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-amber-600/10 to-transparent">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 text-left">
             <div className="flex items-center gap-3 mb-8 px-6 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full w-fit">
               <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse"></span>
               <span className="text-amber-500 text-sm font-black tracking-widest uppercase italic">The NEO Lab</span>
             </div>
             <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8">
               COMPLETE <br/><span className="text-amber-500">AI LAB</span> FOR SCHOOLS
             </h1>
             <p className="max-w-2xl text-xl text-zinc-400 font-medium mb-12 leading-relaxed">
               Where students don't just learn about AI, they build with it. 
               Bring hands-on AI literacy into your campus with the industry's first physical lab setup.
             </p>
             <div className="flex flex-col sm:flex-row gap-6">
                <Link href="#contact" className="px-12 py-5 rounded-full bg-amber-600 text-white font-black text-xl hover:bg-amber-500 transition-all hover:scale-105 shadow-xl hover:shadow-amber-500/20">
                  Build Your Lab
                </Link>
                <Link href="#demo" className="px-12 py-5 rounded-full bg-zinc-900 border border-zinc-700 text-white font-black text-xl hover:bg-zinc-800 transition-all">
                  Request Demo
                </Link>
             </div>
          </div>
          <div className="md:w-1/2 relative group">
             <div className="relative z-10 w-full rounded-[3rem] overflow-hidden border border-zinc-800 shadow-[0_0_100px_rgba(245,158,11,0.15)] group-hover:shadow-[0_0_120px_rgba(245,158,11,0.25)] transition-all duration-700">
               <img 
                 src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698b005bdadd2b06246d9a70_ad312f396b29a851ba356c32b594df78_newhome%20neo.png" 
                 alt="NEO Lab Hardware" 
                 className="w-full h-auto opacity-90 transition-transform duration-700 group-hover:scale-110"
               />
             </div>
             <div className="absolute -top-10 -right-10 w-48 h-48 bg-amber-500/10 blur-[100px] rounded-full" />
          </div>
        </div>
      </section>

      {/* Hardware Components Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
           <h2 className="text-4xl font-extrabold text-white text-center mb-16 underline decoration-amber-500 decoration-4 underline-offset-8">THE NEO ECOSYSTEM</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {components.map((c, i) => (
                <div key={i} className="p-12 rounded-[3.5rem] bg-zinc-950/20 border border-zinc-900 hover:border-amber-500/30 transition-all group flex gap-8 items-start">
                  <div className="text-6xl group-hover:scale-110 transition-transform">{c.icon}</div>
                  <div>
                    <h3 className="text-3xl font-black mb-4 group-hover:text-amber-500 transition-colors italic uppercase tracking-tighter">{c.name}</h3>
                    <p className="text-zinc-400 text-lg leading-relaxed font-medium">
                      {c.desc}
                    </p>
                  </div>
                </div>
              ))}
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
