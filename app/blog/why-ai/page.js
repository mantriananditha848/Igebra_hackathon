"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

export default function WhyAIBlog() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Link href="/" className="inline-flex items-center text-rose-500 font-bold mb-8 hover:gap-2 transition-all group">
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-500 text-xs font-black uppercase tracking-widest">Learning</span>
            <span className="text-zinc-500 text-xs font-bold">March 17, 2026</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-[1.1]">
            Why AI Should Make <span className="text-rose-500 italic uppercase">Children Think</span>, Not Give Them Answers
          </h1>
          
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-rose-500 italic">LT</div>
            <div>
              <div className="text-sm font-bold text-white uppercase italic tracking-tighter">Learning Theory</div>
              <div className="text-xs text-zinc-500 font-medium tracking-widest uppercase">Research Series</div>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 mb-20">
          <div className="rounded-[4rem] overflow-hidden border border-zinc-800 shadow-2xl transition-all duration-700 hover:rotate-2 hover:scale-105 active:rotate-0 active:scale-100">
            <img 
              src="https://cdn.prod.website-files.com/68d6ca4f7a6c4667719b3e18/69b98d2f943f889b0c3a01a8_ChatGPT%20Image%20Mar%2017%2C%202026%2C%2009_24_24%20AM-p-500.png" 
              alt="Socratic Learning Banner" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-6">
           <div className="prose prose-invert prose-rose max-w-none font-medium text-zinc-300 leading-relaxed text-lg italic">
              <p className="text-2xl text-white font-bold mb-10 border-l-4 border-rose-500 pl-8 transition-colors hover:border-white">
                "Answering every question bypasses the brain's learning mechanism. True AI doesn't tell you what to think, it shows you how to arrive at the truth."
              </p>

              <p className="mt-12">
                We live in an age of binary outcome delivery. Need a pizza? One click. Need a ride? One click. Need a fact? Ask a chatbot. But education is not about FACT DELIVERY. It is about COGNITIVE STAMINA building.
              </p>

              <div className="my-12 p-8 rounded-[2rem] bg-zinc-950 border-2 border-dashed border-rose-500/20 text-center">
                 <h3 className="text-rose-500 font-black uppercase text-4xl italic mb-4">THE DOOM LOOP</h3>
                 <p className="text-white text-lg">When students get instant answers, their curiosity muscles atrophy. We call this the 'Cognitive Doom Loop'. AI must be the resistance that keeps them strong.</p>
              </div>

              <h2 className="text-4xl font-black text-white italic uppercase mt-16 mb-4">Socratic Tutoring</h2>
              <p>
                Our AI product, Cypher, is built on the Socratic Method. Instead of handing a student a completed math proof, Cypher asks: "What do you notice about the relationship between these two angles?" or "If we change X, what happens to Y?"
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                 <div className="p-8 bg-zinc-900/50 rounded-3xl border border-zinc-800 hover:border-rose-500/30 transition-all group">
                    <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">🔍</span>
                    <h4 className="text-xl font-bold text-white mb-2 italic">Curiosity over Facts</h4>
                    <p className="text-sm text-zinc-500">Developing the hunter's mind for knowledge seek-out.</p>
                 </div>
                 <div className="p-8 bg-zinc-900/50 rounded-3xl border border-zinc-800 hover:border-rose-500/30 transition-all group">
                    <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">🧠</span>
                    <h4 className="text-xl font-bold text-white mb-2 italic">Stamina over Speed</h4>
                    <p className="text-sm text-zinc-500">Encouraging messy, difficult thinking processes.</p>
                 </div>
              </div>

              <p className="mt-12 text-zinc-400">
                AI in schools should be a mirror, reflecting a student's own potential back to them, and a whetstone, sharpening their critical reasoning through the friction of hard work. That is why our tools prioritize 'How' over 'What'.
              </p>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        &copy; 2026 AI Ready School. All rights reserved.
      </footer>
    </main>
  );
}
