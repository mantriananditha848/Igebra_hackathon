"use client";

import Link from "next/link";
import Navbar from "../../../components/Navbar";

export default function TeacherFirstBlog() {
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
            <span className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-500 text-xs font-black uppercase tracking-widest">Philosophy</span>
            <span className="text-zinc-500 text-xs font-bold">March 24, 2026</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-[1.1]">
            Teacher First: How AI Should <span className="text-rose-500 italic">Empower</span> Educators, Not Replace Them
          </h1>
          
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-rose-500">CM</div>
            <div>
              <div className="text-sm font-bold text-white">Chiranjeevi Maddala</div>
              <div className="text-xs text-zinc-500 font-medium">Founder, AI Ready School</div>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 mb-20">
          <div className="rounded-[3rem] overflow-hidden border border-zinc-800 shadow-2xl skew-y-1 transform hover:skew-y-0 transition-transform duration-700">
            <img 
              src="https://cdn.prod.website-files.com/66cae7289ee76fb750eb2679/6799014603e8fd3f5c0c9cb0_AIRS%20Teacher%20first%20banner.png" 
              alt="Teacher First Banner" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="prose prose-invert prose-rose max-w-none font-medium text-zinc-300 leading-relaxed text-lg">
            <p className="text-2xl text-white font-bold leading-snug mb-10 italic border-l-4 border-rose-500 pl-8 py-2">
              "Human First, AI Next" – our core philosophy ensures that technology handles the mechanical 53% of an educator's workload to return time for the irreplaceable human dimensions of teaching.
            </p>

            <h2 className="text-3xl font-black text-white mt-16 mb-6 uppercase italic tracking-tighter">The Uncomfortable Truth</h2>
            <p>
              The average Indian teacher spends only <span className="text-white font-bold">47%</span> of their hours on actual teaching. The remaining <span className="text-rose-500 font-bold">53%</span> is consumed by a relentless cycle of lesson planning (28%), grading (14%), and administrative reporting (11%). 
            </p>
            <p>
              We are asking our most brilliant minds to spend over half their professional lives acting as data entry clerks and document formatters. This is not just a productivity problem; it is a burnout crisis. 67% of teachers report significant exhaustion, with administrative workload cited as the primary driver.
            </p>

            <div className="my-16 p-10 bg-zinc-950 border border-zinc-900 rounded-[2.5rem] relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-2 h-full bg-rose-500"></div>
               <h3 className="text-rose-500 font-black uppercase tracking-widest text-sm mb-4">The Impact</h3>
               <p className="text-white text-3xl font-black tracking-tight mb-4 group-hover:translate-x-2 transition-transform italic">
                 Recover 50% of your planning time.
               </p>
               <p className="text-zinc-500 font-medium">Reduce a three-hour preparation task to a 45-minute strategic review.</p>
            </div>

            <h2 className="text-3xl font-black text-white mt-16 mb-6 uppercase italic tracking-tighter">The Fear Is Real. The Premise Is Wrong.</h2>
            <p>
              The moment a school introduces AI, the air in the staff room changes. There is a palpable fear that "The Machine" is coming for their jobs. But this fear is based on a fundamental misunderstanding of what teaching is.
            </p>
            <p>
              If teaching was merely "information delivery," then Google and YouTube would have replaced teachers a decade ago. But teaching is <span className="italic text-white underline decoration-rose-500/30">relationship management</span>. It is about spotting the subtle glint of confusion in a student's eyes and knowing exactly which analogy will break the deadlock. It is hyperlocally human.
            </p>

            <h2 className="text-3xl font-black text-white mt-16 mb-6 uppercase italic tracking-tighter italic uppercase">The Morpheus Workflow</h2>
            <p>
              Morpheus was built to be a co-teacher, not a replacement. Here is how it preserves teacher agency:
            </p>
            <ul className="space-y-6 my-10">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-sm">1</span>
                <div><span className="text-white font-bold block">Configure:</span> Teacher selects board, subject, and internal pedagogical style.</div>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-sm">2</span>
                <div><span className="text-white font-bold block">Review:</span> AI generates a structure. The teacher reviews and modifies before any content is built.</div>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-sm">3</span>
                <div><span className="text-white font-bold block">Personalize:</span> Multimodal assets are created based on the teacher's specific review needs.</div>
              </li>
            </ul>

            <h2 className="text-3xl font-black text-white mt-16 mb-6 uppercase italic tracking-tighter">Conclusion: The AI-Powered Teacher</h2>
            <p>
              The goal isn't an AI classroom. It is an AI-powered teacher. A teacher who uses the time saved to have deeper human conversations, design creative "tech-free" lessons, and stay in the profession longer because their role has been made more sustainable and fulfilling.
            </p>
          </div>
          
          {/* Bottom Call to Action */}
          <div className="mt-24 p-12 bg-gradient-to-br from-rose-500/20 to-transparent border border-rose-500/30 rounded-[3rem] text-center">
             <h3 className="text-3xl font-black text-white mb-6 uppercase italic">Ready to empower your staff?</h3>
             <Link href="/#contact" className="inline-flex items-center px-10 py-4 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-rose-600/20 uppercase tracking-widest text-sm">
               Partner With Us
             </Link>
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
