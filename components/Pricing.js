"use client";

import Link from "next/link";

export default function Pricing() {
  return (
    <section id="pricing" className="pt-12 pb-24 px-6 relative bg-black">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
      
      {/* Background glow for the section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-rose-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 flex flex-col items-center text-center">
          <div className="text-sm font-bold tracking-widest uppercase text-rose-500 mb-2">Transparent Pricing</div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-6">
            Scale AI Across Your District
          </h2>
          <p className="max-w-2xl text-base text-zinc-400 font-medium">
            Straightforward pricing that grows with your school's needs. No hidden fees. Complete support and implementation included.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Starter Plan */}
          <div className="group relative p-8 md:p-12 rounded-[2rem] bg-zinc-950 shadow-sm border border-zinc-900 flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-zinc-800">
            <h3 className="text-2xl font-bold text-white mb-2">Single Campus</h3>
            <p className="text-zinc-500 font-medium mb-6">Perfect for individual schools ready to pilot AI.</p>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-extrabold text-white">Custom</span>
              <span className="text-zinc-400 font-medium">/ year</span>
            </div>
            
            <Link href="#contact" className="w-full inline-flex h-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-sm font-semibold text-white transition-all hover:bg-zinc-800 hover:border-zinc-500 mb-8">
              Request a Quote
            </Link>

            <ul className="space-y-4 mb-8 flex-1">
              {[
                "Access to Cypher & Morpheus",
                "Up to 1,000 Student Licenses",
                "Standard Data Privacy Controls",
                "Email Support"
              ].map((feature, i) => (
                <li key={i} className="flex items-start text-zinc-300 font-medium text-sm">
                  <svg className="w-5 h-5 mr-3 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Enterprise Plan (Featured) */}
          <div className="group relative p-8 md:p-12 rounded-[2rem] bg-zinc-950 shadow-sm border border-rose-500/30 flex flex-col transition-all duration-300 hover:shadow-rose-500/10 hover:shadow-2xl hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent rounded-[2rem] pointer-events-none" />
            
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-rose-500 text-white text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-lg">
              Most Popular
            </div>

            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">District Enterprise</h3>
            <p className="text-zinc-500 font-medium mb-6 relative z-10">Full ecosystem deployment across multiple schools.</p>
            <div className="flex items-baseline gap-2 mb-8 relative z-10">
              <span className="text-5xl font-extrabold text-white">Custom</span>
              <span className="text-zinc-400 font-medium">/ year</span>
            </div>
            
            <Link href="#contact" className="w-full inline-flex h-12 items-center justify-center rounded-xl bg-rose-500 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-600 mb-8 relative z-10">
              Schedule Strategy Call
            </Link>

            <ul className="space-y-4 flex-1 relative z-10">
              {[
                "Full 5-Product Ecosystem Access",
                "Unlimited Student & Teacher Licenses",
                "NEO Physical Lab Setup & Hardware",
                "Advanced Matrix Security & Compliance",
                "Dedicated 24/7 Account Manager",
                "On-Site Teacher Training Programs"
              ].map((feature, i) => (
                <li key={i} className="flex items-start text-zinc-300 font-medium text-sm">
                  <svg className="w-5 h-5 mr-3 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
