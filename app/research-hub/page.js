"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { Search } from "lucide-react";

const tools = [
  { name: "Research Buddy", desc: "An AI assistant for source analysis, reporting, and exploration.", icon: "📚" },
  { name: "Chat with Videos", desc: "Interactive AI-generated summaries and Q&A for any video.", icon: "📼" },
  { name: "Chat with PDFs", desc: "Interact with uploaded PDF documents through AI-powered chat.", icon: "📄" },
  { name: "Text Playground", desc: "Summarize, expand, and translate research text instantly.", icon: "✍️" },
  { name: "Document Vault", desc: "Dedicated management space for research documents and assets.", icon: "🔐" },
  { name: "Citation Engine", desc: "Auto-generate citations for your research papers and sources.", icon: "🔖" },
];

export default function ResearchHub() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter tools based on search query (checks name and description)
  const filteredTools = tools.filter((tool) =>
    tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute bottom-0 left-[20%] w-96 h-96 bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-sm font-black tracking-[0.3em] uppercase text-rose-500 mb-6">Investigate & Analyze</h2>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-none">
            Research <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">Hub</span>
          </h1>
          <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed mb-12">
            Tools for conducting deep research on various topics and writing papers with the help of AI.
          </p>

          {/* Interactive Search Bar */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative flex items-center bg-zinc-900/80 border border-zinc-800 rounded-full px-6 py-4 shadow-2xl backdrop-blur-md focus-within:border-rose-500/50 focus-within:ring-1 focus-within:ring-rose-500/50 transition-all">
              <Search className="text-zinc-500 mr-4 group-focus-within:text-rose-400 transition-colors" size={24} />
              <input 
                type="text" 
                placeholder="Search tools, like 'PDF' or 'Citation'..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-lg text-white placeholder:text-zinc-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="pb-32 px-6">
        {filteredTools.length > 0 ? (
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredTools.map((tool, i) => (
              <div key={i} className="group p-10 rounded-[2.5rem] bg-zinc-950/50 border border-zinc-900 hover:border-rose-500/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(244,63,94,0.1)]">
                 <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{tool.icon}</div>
                 <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide">{tool.name}</h3>
                 <p className="text-zinc-500 font-medium leading-relaxed">{tool.desc}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto text-center py-20 border border-dashed border-zinc-800 rounded-[2.5rem]">
             <p className="text-2xl text-zinc-500 font-bold mb-2">No tools found</p>
             <p className="text-zinc-600">Try searching for something else.</p>
          </div>
        )}

        {/* Closing CTA */}
        <div className="mt-24 max-w-4xl mx-auto p-12 rounded-[3.5rem] bg-gradient-to-br from-rose-500/10 to-transparent border border-rose-500/20 text-center">
           <h3 className="text-3xl font-black text-white mb-6 italic uppercase tracking-tighter">Ready to research?</h3>
           <Link href="/call" className="inline-flex items-center px-10 py-4 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-rose-600/20 uppercase tracking-widest text-sm">
             Open Research Buddy
           </Link>
        </div>
      </section>
    </main>
  );
}
