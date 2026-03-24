"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener for dynamic navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Banner (Highly impressive for SaaS marketing) */}
      <div className="hidden sm:flex items-center justify-center w-full h-10 bg-gradient-to-r from-rose-600 via-rose-500 to-indigo-600 text-white text-xs font-semibold tracking-wide px-4 relative z-50">
        <span className="flex h-2 w-2 rounded-full bg-white mr-3 animate-pulse"></span>
        <span className="opacity-90">Exciting News: Cypher 2.0 has officially launched for K-12!</span>
        <Link href="#cypher" className="ml-2 underline underline-offset-2 hover:text-rose-100 transition-colors">
          See what's new &rarr;
        </Link>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-black/70 backdrop-blur-xl border-b border-zinc-800 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" 
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className={`max-w-7xl mx-auto px-6 flex items-center gap-10 transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group relative z-10 mr-auto">
            <img 
              src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698c31a6b5cb37dc80e2cfbc_logo-tm.png" 
              alt="AI Ready School Logo" 
              className="h-8 md:h-10 w-auto transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Center Links (With Dropdown illusions & animated underlines) */}
          <div className="hidden md:flex items-center space-x-1">
            {/* AI Platform Dropdown */}
            <div className="relative group/platform">
              <button className="px-4 py-2 text-sm font-semibold text-zinc-300 transition-all duration-300 flex items-center gap-1 rounded-full group-hover/platform:bg-zinc-800 group-hover/platform:text-white">
                Our AI Platform
                <svg className="w-3.5 h-3.5 text-zinc-500 group-hover/platform:text-white transition-transform group-hover/platform:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-2 w-64 bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden opacity-0 translate-y-2 pointer-events-none group-hover/platform:opacity-100 group-hover/platform:translate-y-0 group-hover/platform:pointer-events-auto transition-all duration-300 shadow-2xl z-[100]">
                <div className="p-2 space-y-1">
                  <Link href="/learning-hub" className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-900 text-zinc-400 hover:text-rose-500 transition-all group/item">
                    <span className="text-xl group-hover/item:scale-110 transition-transform">🎓</span>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest leading-tight">Learning Hub</div>
                      <div className="text-[10px] opacity-50">Interactive guided AI lessons</div>
                    </div>
                  </Link>
                  <Link href="/creative-hub" className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-900 text-zinc-400 hover:text-rose-500 transition-all group/item">
                    <span className="text-xl group-hover/item:scale-110 transition-transform">🎨</span>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest leading-tight">Creative Hub</div>
                      <div className="text-[10px] opacity-50">Produce exciting digital assets</div>
                    </div>
                  </Link>
                  <Link href="/project-hub" className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-900 text-zinc-400 hover:text-rose-500 transition-all group/item">
                    <span className="text-xl group-hover/item:scale-110 transition-transform">💻</span>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest leading-tight">Project Hub</div>
                      <div className="text-[10px] opacity-50">Build real AI apps & projects</div>
                    </div>
                  </Link>
                  <Link href="/research-hub" className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-900 text-zinc-400 hover:text-rose-500 transition-all group/item">
                    <span className="text-xl group-hover/item:scale-110 transition-transform">📚</span>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest leading-tight">Research Hub</div>
                      <div className="text-[10px] opacity-50">Deep analysis & citation tools</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            <Link href="#products" className="group relative px-4 py-2 text-sm font-semibold text-zinc-300 transition-all duration-300 flex items-center gap-1 rounded-full hover:bg-zinc-800 hover:text-white hover:shadow-lg">
              Solutions
              <svg className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            <Link href="#trust" className="group relative px-4 py-2 text-sm font-semibold text-zinc-300 transition-all duration-300 flex items-center rounded-full hover:bg-zinc-800 hover:text-white hover:shadow-lg">
              Customers
            </Link>

            <Link href="#pricing" className="group relative px-4 py-2 text-sm font-semibold text-zinc-300 transition-all duration-300 flex items-center rounded-full hover:bg-zinc-800 hover:text-white hover:shadow-lg">
              Pricing
            </Link>

            <Link href="#blogs" className="group relative px-4 py-2 text-sm font-semibold text-zinc-300 transition-all duration-300 flex items-center rounded-full hover:bg-zinc-800 hover:text-white hover:shadow-lg">
              Blog
            </Link>
          </div>

          {/* Right specific CTAs */}
          <div className="flex items-center gap-3">
            <Link href="/signin" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex px-4 py-2 text-sm font-bold text-zinc-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <div className="w-[1px] h-4 bg-zinc-800 hidden sm:block"></div>
            
            {/* Premium Button with Glow Box-Shadow */}
            <Link href="/call" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center justify-center h-10 px-6 ml-2 text-sm font-bold text-white transition-all rounded-full bg-rose-500 hover:bg-rose-600 shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:shadow-[0_0_25px_rgba(244,63,94,0.5)] hover:scale-105 active:scale-95">
              Schedule a Call
              <svg className="w-4 h-4 ml-1.5 opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

        </div>
      </nav>
    </>
  );
}
