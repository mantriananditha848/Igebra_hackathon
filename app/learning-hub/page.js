"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";

const tools = [
  { name: "AI Buddy", desc: "A 24/7 personal assistant for study support and content creation.", icon: "🤖" },
  { name: "Assessment Generator", desc: "Create multi-format tests with auto-evaluation and analytics.", icon: "📝" },
  { name: "Lesson Generator", desc: "Generates ready-to-teach notes, case studies, and activities.", icon: "🎓" },
  { name: "Evaluator", desc: "AI-powered automated rubric-based grading for answer sheets.", icon: "⚖️" },
  { name: "Study Planner", desc: "Builds personalized study schedules based on student goals.", icon: "📅" },
  { name: "Assignment Engine", desc: "Creates instant, objective-aligned assignments with auto-grading.", icon: "⚡" },
];

export default function LearningHub() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-sm font-black tracking-[0.3em] uppercase text-rose-500 mb-6">Discovery & Guidance</h2>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-none">
            Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">Hub</span>
          </h1>
          <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed">
            Interactive AI Tools that make the process of learning super exciting. These AI Tools are powerful companions for a child.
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
           <h3 className="text-3xl font-black text-white mb-6 italic uppercase tracking-tighter">Ready to learn smart?</h3>
           <Link href="/call" className="inline-flex items-center px-10 py-4 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-rose-600/20 uppercase tracking-widest text-sm">
             Access Learning Hub
           </Link>
        </div>
      </section>
    </main>
  );
}
