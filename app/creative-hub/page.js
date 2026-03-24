"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";

const tools = [
  { name: "Comic Strip Generator", desc: "Transforms stories and ideas into unique, AI-generated comic strips.", icon: "🎨" },
  { name: "Image Generator", desc: "Produces high-quality AI images from text or visual prompts.", icon: "🌌" },
  { name: "Video Clip Creator", desc: "Mixing clips and music to create engaging student videos.", icon: "🎥" },
  { name: "Movie Generator", desc: "Complete AI movies with full storylines, characters, and visuals.", icon: "🎬" },
  { name: "Music Hub", desc: "Compose AI-powered soundtracks for projects and presentations.", icon: "🎵" },
  { name: "Abstract Visualizer", desc: "Turn mathematical data into stunning 3D visual art.", icon: "🏗️" },
];

export default function CreativeHub() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-sm font-black tracking-[0.3em] uppercase text-rose-500 mb-6">Creativity & Imagination</h2>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-none">
            Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">Hub</span>
          </h1>
          <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed">
            AI-powered creative tools for children to explore their creativity and produce exciting digital assets.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((tool, i) => (
            <div key={i} className="group p-10 rounded-[2.5rem] bg-zinc-950/50 border border-zinc-900 hover:border-rose-500/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(244,63,94,0.1)]">
               <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{tool.icon}</div>
               <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide">{tool.name}</h3>
               <p className="text-zinc-500 font-medium leading-relaxed">{tool.desc}</p>
            </div>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="mt-24 max-w-4xl mx-auto p-12 rounded-[3.5rem] bg-gradient-to-br from-rose-500/10 to-transparent border border-rose-500/20 text-center">
           <h3 className="text-3xl font-black text-white mb-6 italic uppercase tracking-tighter">Ready to create?</h3>
           <Link href="/call" className="inline-flex items-center px-10 py-4 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-rose-600/20 uppercase tracking-widest text-sm">
             Access Creative Hub
           </Link>
        </div>
      </section>
    </main>
  );
}
