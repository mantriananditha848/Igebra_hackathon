"use client";

import Link from "next/link";

export default function ScheduleCall() {
  return (
    <main className="min-h-screen flex bg-black font-sans selection:bg-rose-500/30">
      {/* Background depth gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-black pointer-events-none"></div>

      {/* Left Column: Authentic Brand Visual */}
      <div className="hidden lg:flex flex-col flex-1 relative p-16 justify-between border-r border-zinc-900 z-10">
        <div className="relative">
          <Link href="/">
             <img 
               src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698c31a6b5cb37dc80e2cfbc_logo-tm.png" 
               alt="AI Ready School Logo" 
               className="h-10 w-auto" 
             />
          </Link>
        </div>

        <div className="relative">
           <h1 className="text-4xl font-bold text-white tracking-tight leading-tight mb-4">
             Let's Build Your <span className="text-rose-500 italic underline decoration-rose-500/20 underline-offset-8">AI RoadMap</span>.
           </h1>
           <p className="text-zinc-500 text-base font-medium max-w-sm leading-relaxed">
             Join over 1,000+ school leaders who are transforming their student outcomes with Human-First AI.
           </p>
        </div>

        <div className="relative text-zinc-700 text-[10px] font-black uppercase tracking-[0.4em]">
           Strategic Consultation
        </div>
      </div>

      {/* Right Column: Refined Booking Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-16 relative z-10 overflow-auto">
         <div className="w-full max-w-md">
            <div className="mb-10 lg:text-left text-center">
               <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Schedule a Strategy Call</h2>
               <p className="text-zinc-500 text-sm font-medium">Select a slot to discuss your school's vision.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Name</label>
                    <input type="text" placeholder="John Doe" className="w-full h-11 px-5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none text-sm placeholder:text-zinc-700" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">School Name</label>
                    <input type="text" placeholder="Global Academy" className="w-full h-11 px-5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none text-sm placeholder:text-zinc-700" />
                 </div>
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Official Email</label>
                  <input type="email" placeholder="principal@school.com" className="w-full h-11 px-5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none text-sm placeholder:text-zinc-700" />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Consultation Date</label>
                  <input type="date" className="w-full h-11 px-5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none text-sm [color-scheme:dark]" />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Brief Vision (Optional)</label>
                  <textarea placeholder="How can we help your school today?" rows={3} className="w-full p-5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none text-sm placeholder:text-zinc-700 resize-none"></textarea>
               </div>

               <div className="pt-2">
                 <button type="submit" className="w-full h-12 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-rose-600/10 active:scale-[0.98]">
                   Confirm Consultation
                 </button>
               </div>
            </form>

            <div className="mt-12 text-center">
               <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-[0.2em]">
                 A strategist will contact you within 24 hours.
               </p>
            </div>
         </div>
      </div>
    </main>
  );
}
