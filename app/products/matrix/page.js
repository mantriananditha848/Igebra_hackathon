"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

const infrastructureFeatures = [
  { name: "Data Sovereignty", desc: "Private servers ensure sensitive school data never leaves the campus.", icon: "🛡️" },
  { name: "Cost Efficiency", desc: "Local deployments reduce high monthly AI subscription costs for thousands of users.", icon: "💰" },
  { name: "High Performance", desc: "Low-latency access via local network eliminates cloud-based wait times.", icon: "🚀" },
  { name: "End-to-End Encryption", desc: "Uncompromising security for K-12 data privacy and district compliance.", icon: "🔐" }
];

export default function MatrixPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-purple-600/10 to-transparent">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-10 px-8 py-3 bg-purple-500/10 border border-purple-500/20 rounded-full w-fit animate-in fade-in slide-in-from-top-4 duration-1000">
             <span className="w-3 h-3 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
             <span className="text-purple-500 text-sm font-black tracking-[0.2em] uppercase italic">Local AI Backing</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tight mb-8 drop-shadow-2xl">
            AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-700 italic">INFRASTRUCTURE</span> <br/>FOR SCHOOLS
          </h1>
          <p className="max-w-3xl text-xl md:text-2xl text-zinc-400 font-medium mb-16 leading-relaxed">
            Power-up your school with local data sovereignty. Matrix provides 
            secure, scalable, and on-campus AI hosting for every student and teacher.
          </p>
          <div className="flex flex-col sm:flex-row gap-8">
             <Link href="#contact" className="px-12 py-5 rounded-3xl bg-purple-600 text-white font-black text-xl hover:bg-purple-500 transition-all hover:scale-105 shadow-2xl hover:shadow-purple-500/30">
               Secure Your Campus
             </Link>
             <Link href="#pricing" className="px-12 py-5 rounded-3xl bg-zinc-900 border border-zinc-700 text-white font-black text-xl hover:bg-zinc-800 transition-all">
               View Specs
             </Link>
          </div>
        </div>
      </section>

      {/* Infrastructure Visualization */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative overflow-hidden rounded-[4rem] border border-zinc-800 shadow-[0_0_150px_rgba(168,85,247,0.1)] group">
           <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
           <img 
             src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1200&q=90" 
             alt="Matrix Infrastructure Visualization" 
             className="w-full h-auto opacity-80 transition-transform duration-1000 group-hover:scale-105"
           />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-10 bg-black/60 backdrop-blur-3xl border border-white/5 rounded-3xl text-center max-w-[400px]">
                 <div className="text-purple-500 text-4xl mb-4">🛡️</div>
                 <h3 className="text-2xl font-black text-white italic uppercase mb-2">Zero-Trust Backbone</h3>
                 <p className="text-sm text-zinc-400 font-medium">Matrix architecture is built on the highest K-12 data privacy standards, ensuring absolute isolation of student prompts.</p>
              </div>
           </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="py-24 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {infrastructureFeatures.map((f, i) => (
                <div key={i} className="p-12 rounded-[3.5rem] bg-zinc-950/40 border border-zinc-800 hover:border-purple-500/50 transition-all group flex flex-col h-full hover:shadow-2xl hover:shadow-purple-500/5">
                  <div className="text-6xl mb-12 group-hover:scale-110 group-hover:rotate-6 transition-transform w-fit">{f.icon}</div>
                  <h3 className="text-3xl font-black mb-6 group-hover:text-purple-400 transition-colors uppercase italic tracking-tighter">{f.name}</h3>
                  <p className="text-zinc-400 text-xl leading-snug font-medium">
                    {f.desc}
                  </p>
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
