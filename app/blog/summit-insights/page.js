"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

export default function SummitInsightsBlog() {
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
            <span className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-500 text-xs font-black uppercase tracking-widest">Events</span>
            <span className="text-zinc-500 text-xs font-bold">March 24, 2026</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-[1.1]">
            What <span className="text-rose-500 italic uppercase underline decoration-rose-500/30 decoration-8 underline-offset-8">1,000+ Visitors</span> India AI Impact Summit Taught Us
          </h1>
          
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-rose-500 italic">SI</div>
            <div>
              <div className="text-sm font-bold text-white uppercase italic tracking-tighter">Summit Insights</div>
              <div className="text-xs text-zinc-500 font-medium tracking-widest uppercase">Field Report</div>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 mb-20">
          <div className="rounded-[4rem] overflow-hidden border border-zinc-800 shadow-2xl transition-all duration-1000 rotate-1 group hover:rotate-0 hover:scale-[1.02]">
            <img 
              src="https://cdn.prod.website-files.com/68d6ca4f7a6c4667719b3e18/69bd4becbc8c1da49deacd90_CITY%20FINALE%20-%20DELHI%20(1).jpg-p-500.jpeg" 
              alt="Summit Insight Banner" 
              className="w-full h-auto grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-6">
           <div className="prose prose-invert prose-rose max-w-none font-medium text-zinc-300 leading-relaxed text-lg italic">
              <p className="text-2xl text-white font-bold mb-10 border-l-4 border-rose-500 pl-8 transition-colors hover:border-white">
                "We spent three days listening. To over 1,000 school leaders. The mandate from the Indian educational sector is clear: AI must be secure, staff-led, and child-centered."
              </p>

              <p className="mt-12 text-zinc-400">
                At the India AI Impact Summit in Delhi, our team met with an incredible cohort of educators, administrators, and policy markers. From private international academies to large-scale public school districts, the questions being asked have reached a fever pitch. 
              </p>

              <div className="my-16 flex flex-col md:flex-row gap-8">
                 <div className="flex-1 p-8 bg-zinc-950/20 border-2 border-zinc-900 rounded-[2rem] hover:border-rose-500/30 transition-all group">
                    <span className="text-rose-500 text-5xl font-black mb-4 block group-hover:scale-110 transition-transform tracking-tighter italic">75%</span>
                    <h4 className="text-white font-bold mb-2 italic">Teacher Anxiety</h4>
                    <p className="text-sm text-zinc-500 font-medium">Of leaders cite staff resistance or fear of replacement as the #1 blocker to AI adoption.</p>
                 </div>
                 <div className="flex-1 p-8 bg-zinc-950/20 border-2 border-zinc-900 rounded-[2rem] hover:border-rose-500/30 transition-all group">
                    <span className="text-rose-500 text-5xl font-black mb-4 block group-hover:scale-110 transition-transform tracking-tighter italic">92%</span>
                    <h4 className="text-white font-bold mb-2 italic">Privacy First</h4>
                    <p className="text-sm text-zinc-500 font-medium">Of district administrators won't approve cloud-based AI without on-prem infrastructure proof.</p>
                 </div>
              </div>

              <h2 className="text-4xl font-black text-white italic uppercase mt-16 mb-4">The Data Sovereignty Mandate</h2>
              <p>
                One of the most striking recurring themes was the absolute non-negotiability of student data security. This is why our Matrix product—a local AI hosting solution—became the center of every conversation. 
              </p>

              <p className="mt-8 text-white font-black italic uppercase text-lg border-2 border-rose-500/20 p-8 rounded-3xl">
                "Our school in Bangalore can't just 'use' ChatGPT. We need to KNOW exactly where the data goes. If it's not within our four walls, it's not safe enough." — District Head
              </p>

              <h2 className="text-4xl font-black text-white italic uppercase mt-16 mb-4">The Thinking 2.0 Goal</h2>
              <p className="mt-12 text-zinc-400">
                School leaders don't want 'AI Classrooms'. They want children who can out-think machines. The summit proved that the sector isn't looking for tech tools—they are looking for pedagogical guardrails that preserve the soul of the Indian educational tradition while embracing the future.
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
