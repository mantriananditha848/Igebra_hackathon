"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";

const capabilities = [
  { id: "text", label: "Text Content", icon: "📝", content: "Generate complex essays, study guides, and explanations in seconds. Cypher adapts language complexity to match the student's grade level." },
  { id: "code", label: "Code & Logic", icon: "💻", content: "Master programming with real-time logic checks. Cypher explains the *why* behind every line of code without just writing it for you." },
  { id: "visual", label: "Visual Arts", icon: "🎨", content: "Create stunning, safe images and diagrams for projects. A controlled creative sandbox that respects student safety and academic integrity." },
  { id: "youtube", label: "YouTube Analysis", icon: "📺", content: "Transcribe and analyze educational videos. Instant summaries and topic-specific test questions generated from any learning video link." },
];

const faq = [
  { q: "Is Cypher safe for elementary students?", a: "Absolutely. Cypher has built-in ethical guardrails and grade-appropriate language models to ensure a safe learning environment for all ages." },
  { q: "Does it help students cheat?", a: "No. Cypher is a Socratic tutor. It focuses on guiding students through thinking processes rather than providing immediate final answers." },
  { q: "Can teachers track student progress?", a: "Yes. Every interaction is logged in the Zion Dashboard, allowing teachers to see exactly where a student is struggling or excelling." },
];

export default function CypherPage() {
  const [activeTab, setActiveTab] = useState("text");

  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <img 
            src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/69bd4bbbf23581c6b7b21bc1_cypher-logo.png" 
            alt="Cypher Logo" 
            className="h-16 md:h-20 mb-8 animate-in fade-in zoom-in duration-700" 
          />
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            A Personal Learning Companion
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-zinc-400 font-medium mb-10 leading-relaxed">
            Empower your students with a Socratic AI tutor that guides them through challenges, 
            sparking curiosity and building genuine subject mastery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#contact" className="px-8 py-4 rounded-full bg-rose-500 text-white font-bold text-lg hover:bg-rose-600 transition-all shadow-lg hover:shadow-rose-500/25 hover:scale-105 active:scale-95">
              Try Cypher for Free
            </Link>
            <Link href="#demo" className="px-8 py-4 rounded-full bg-zinc-900 border border-zinc-700 text-white font-bold text-lg hover:bg-zinc-800 transition-all">
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Capability Tabs */}
      <section className="py-24 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Unlimited Creative Potential</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">See how Cypher handles different learning formats with ease.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {capabilities.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeTab === tab.id ? 'bg-rose-500 border-rose-400' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'} border-2`}
              >
                <span>{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 md:p-12 min-h-[400px] flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <span className="text-rose-500 font-bold tracking-widest uppercase text-sm">{capabilities.find(t => t.id === activeTab).label} Interface</span>
              <h3 className="text-3xl md:text-4xl font-extrabold mt-4 mb-6">{capabilities.find(t => t.id === activeTab).label} with Cypher</h3>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                {capabilities.find(t => t.id === activeTab).content}
              </p>
              <ul className="space-y-4">
                {['Real-time feedback', 'Grade-appropriate language', 'Secure sandboxing'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-200 font-medium">
                    <svg className="w-5 h-5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/2 w-full aspect-video bg-black rounded-2xl border border-zinc-800 shadow-2xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="h-8 border-b border-zinc-800 bg-zinc-900/50 flex items-center px-4 gap-2">
                 <div className="w-2 h-2 rounded-full bg-rose-500/50" />
                 <div className="w-2 h-2 rounded-full bg-zinc-700" />
                 <div className="w-2 h-2 rounded-full bg-zinc-700" />
               </div>
               <div className="p-6 flex items-center justify-center h-full">
                  <span className="text-6xl animate-bounce">{capabilities.find(t => t.id === activeTab).icon}</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 360 Learner Profile Visualization */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">The 360&deg; Learner Profile</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-10">
              Cypher tracks student growth across four critical dimensions. It’s not just about marks; 
              it’s about nurturing the skills needed for the future of work.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Curiosity', desc: 'Questions asked per session', val: '88%' },
                { label: 'Logic', desc: 'Step-by-step reasoning', val: '72%' },
                { label: 'Thinking', desc: 'Creativity & synthesis', val: '91%' },
                { label: 'Engagement', desc: 'Time spent learning', val: '95%' }
              ].map((stat, i) => (
                <div key={i} className="bg-zinc-950/80 border border-zinc-800 p-6 rounded-2xl">
                  <div className="text-rose-500 font-bold text-2xl mb-1">{stat.val}</div>
                  <div className="text-white font-bold text-sm mb-1">{stat.label}</div>
                  <div className="text-zinc-500 text-xs">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 relative">
             <div className="w-full aspect-square max-w-[500px] border-2 border-dashed border-rose-500/20 rounded-full flex items-center justify-center p-8 relative">
                <div className="absolute inset-0 bg-rose-500/5 blur-3xl animate-pulse rounded-full" />
                <div className="relative z-10 w-full h-full bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center overflow-hidden shadow-2xl">
                   {/* Mock Radar Chart UI */}
                   <div className="w-64 h-64 border-2 border-rose-500/30 rounded-full flex items-center justify-center">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 bg-rose-500 text-[10px] font-bold rounded">Curiosity</div>
                     <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 p-2 bg-rose-500 text-[10px] font-bold rounded">Logic</div>
                     <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 p-2 bg-rose-500 text-[10px] font-bold rounded">Thinking</div>
                     <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 p-2 bg-rose-500 text-[10px] font-bold rounded">Engagement</div>
                     <div className="w-48 h-48 bg-rose-500/20 rotate-45 animate-spin-slow" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* How it Works / FAQ */}
      <section className="py-24 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-16 underline decoration-rose-500 decoration-4 underline-offset-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faq.map((item, i) => (
              <div key={i} className="group border-b border-zinc-800 pb-8 last:border-0">
                <h4 className="text-xl font-bold mb-3 flex items-center justify-between group-hover:text-rose-500 transition-colors">
                  {item.q}
                  <span className="text-rose-500 text-2xl">+</span>
                </h4>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-extrabold mb-8 italic">Ready to Transform Your Classroom?</h2>
          <Link href="#contact" className="inline-flex items-center px-10 py-5 rounded-full bg-rose-600 text-white font-black text-xl hover:bg-rose-500 transition-all hover:scale-110 shadow-2xl hover:shadow-rose-600/40">
            Get Cypher for Your School
            <svg className="w-6 h-6 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Basic Footer */}
      <footer className="py-12 border-t border-zinc-800 text-center text-zinc-500 text-sm">
        <p>&copy; 2026 AI Ready School. All rights reserved.</p>
      </footer>
    </main>
  );
}
