"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

const features = [
  { 
    title: "Super Fast Lesson Plans", 
    desc: "Generate comprehensive plans aligned to IB, Cambridge, or CBSE in seconds.", 
    icon: "⚡" 
  },
  { 
    title: "Personalized AI Tutor", 
    desc: "A 24/7 learning companion for every student that adapts to their pace.", 
    icon: "🎓" 
  },
  { 
    title: "In-depth Insights", 
    desc: "Real-time analytics to monitor student performance and engagement.", 
    icon: "📊" 
  }
];

export default function MorpheusPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-purple-900/20 to-black">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 text-left">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center border border-rose-500/50">
                <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <span className="text-xl font-black tracking-tighter text-white">Morpheus</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              The Future Of <br/><span className="text-rose-500">Teaching Is Here!</span>
            </h1>
            <p className="text-xl text-zinc-400 font-medium mb-10 leading-relaxed">
              Using AI in the right way can make the process of teaching truly wonderful. 
              Automate the mundane and focus on what matters most: your students.
            </p>
            <div className="flex flex-wrap gap-6 mb-12">
               {[
                 { val: '75%', label: 'Time Saved' },
                 { val: '24x7', label: 'Support' },
                 { val: '2x', label: 'Faster Lessons' }
               ].map((stat, i) => (
                 <div key={i} className="bg-zinc-900/50 border border-zinc-800 px-6 py-4 rounded-2xl min-w-[120px]">
                   <div className="text-2xl font-black text-rose-500">{stat.val}</div>
                   <div className="text-xs text-zinc-500 font-bold uppercase">{stat.label}</div>
                 </div>
               ))}
            </div>
            <Link href="#contact" className="inline-flex items-center px-8 py-4 rounded-full bg-rose-600 text-white font-bold text-lg hover:bg-rose-500 transition-all hover:scale-105 shadow-lg shadow-rose-600/20">
              Experience Morpheus Now
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="md:w-1/2 relative">
             <div className="relative z-10 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
                <img 
                  src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698aec2dbe07e5d9c82f23f1_8107daab403fd03c44f2961411a40c2d_new%20home%20morph.png" 
                  alt="Morpheus Dashboard" 
                  className="w-full h-auto"
                />
             </div>
             {/* Decorative elements */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-500/20 blur-[80px] rounded-full" />
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 blur-[80px] rounded-full" />
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 hover:border-rose-500/30 transition-all group">
                <div className="text-4xl mb-6">{f.icon}</div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-rose-500 transition-colors uppercase italic">{f.title}</h3>
                <p className="text-zinc-400 leading-relaxed font-medium">{f.desc}</p>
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
