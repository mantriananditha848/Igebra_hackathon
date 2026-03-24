"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen flex bg-black font-sans selection:bg-rose-500/30">
      {/* Subtle background gradient for depth */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-zinc-950 to-black pointer-events-none"></div>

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
             Welcome to the <span className="text-rose-500">Thinking 2.0</span> Ecosystem.
           </h1>
           <p className="text-zinc-500 text-base font-medium max-w-sm leading-relaxed">
             Access the world's first Human-First AI platform designed specifically for K-12.
           </p>
        </div>

        <div className="relative text-zinc-700 text-[10px] font-black uppercase tracking-[0.4em]">
           Establish Connection
        </div>
      </div>

      {/* Right Column: Refined Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-16 relative z-10">
         <div className="w-full max-w-sm">
            <div className="mb-10 lg:text-left text-center">
               <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Welcome Back</h2>
               <p className="text-zinc-500 text-sm font-medium">Please enter your details to sign in</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="you@email.com"
                    className="w-full h-12 px-5 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none font-medium placeholder:text-zinc-700"
                  />
               </div>

               <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                     <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Password</label>
                     <Link href="#" className="text-rose-500 hover:text-rose-400 text-xs font-bold transition-all">Forgot?</Link>
                  </div>
                  <div className="relative">
                     <input 
                       type={showPassword ? "text" : "password"} 
                       placeholder="••••••••"
                       className="w-full h-12 px-5 pr-12 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-rose-500/50 transition-all outline-none font-medium placeholder:text-zinc-700"
                     />
                     <button 
                       type="button"
                       onClick={() => setShowPassword(!showPassword)}
                       className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-rose-500 transition-colors"
                     >
                       {showPassword ? (
                         <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                       ) : (
                         <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.888 9.888L21 21M9.889 9.889L3 3" /></svg>
                       )}
                     </button>
                  </div>
               </div>

               <div className="pt-4">
                 <button 
                   type="submit"
                   className="w-full h-12 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-rose-600/10 active:scale-[0.98]"
                 >
                   Sign In
                 </button>
               </div>
            </form>

            <div className="mt-12 text-center">
               <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-[0.2em]">
                 © 2026 Learnia.ai
               </p>
            </div>
         </div>
      </div>
    </main>
  );
}
