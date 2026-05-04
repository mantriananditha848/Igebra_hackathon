"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Sparkles, ArrowRight } from "lucide-react";

const searchSuggestions = [
  "How to automate grading?",
  "What is Cypher?",
  "Build a custom AI curriculum",
  "Generate lesson plans for history",
];

export default function Hero() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const filteredSuggestions = searchSuggestions.filter((s) => 
    s.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="relative pt-8 pb-12 md:pt-12 md:pb-16 overflow-hidden flex flex-col justify-center items-center text-center px-6 bg-black">
      
      {/* Background decorations (radial glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dtg0cqxof/image/upload/v1689679123/grid_t1ehmb.svg')] bg-center [mask-image:linear-gradient(180deg,black,rgba(0,0,0,0))] opacity-20 pointer-events-none invert mix-blend-screen" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center w-full">

        <div className="mb-6 inline-flex items-center rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-sm font-medium text-rose-400">
          <span className="flex h-2 w-2 rounded-full bg-rose-500 mr-2 animate-pulse"></span>
          Now available for K-12
        </div>
        
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-full leading-[1.2] mb-4 whitespace-pre-wrap">
          Bring Artificial Intelligence <br className="hidden md:block" />to Your Classroom
        </h1>

        <p className="mt-6 max-w-2xl text-base md:text-lg text-zinc-400 leading-relaxed font-normal mb-10">
          We provide everything your school needs to adapt to the AI era. Give every student a personalized learning companion and save teachers hours of planning time every week.
        </p>

        {/* Interactive Fake Search Bar */}
        <div className="w-full max-w-2xl relative z-20 mb-10 group">
          <div className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className={`relative flex items-center bg-zinc-900/80 border ${isFocused ? 'border-rose-500/50 ring-1 ring-rose-500/50 rounded-t-3xl rounded-b-none md:rounded-t-full md:rounded-b-none' : 'border-zinc-800 rounded-full'} px-6 py-4 shadow-2xl backdrop-blur-md transition-all`}>
            <Search className={`mr-4 transition-colors ${isFocused ? 'text-rose-400' : 'text-zinc-500'}`} size={24} />
            <input 
              type="text" 
              placeholder="Ask anything or search for tools..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              className="w-full bg-transparent border-none outline-none text-lg text-white placeholder:text-zinc-600"
            />
            <button className="hidden md:flex ml-2 bg-rose-600 hover:bg-rose-500 text-white rounded-full p-2 transition-transform hover:scale-110">
               <ArrowRight size={20} />
            </button>
          </div>

          {/* Fake Dropdown Suggestions */}
          {isFocused && (
            <div className="absolute top-full left-0 w-full bg-zinc-900/95 border border-t-0 border-rose-500/50 backdrop-blur-xl rounded-b-3xl md:rounded-b-[2rem] shadow-2xl overflow-hidden flex flex-col text-left text-zinc-300">
               {filteredSuggestions.length > 0 ? (
                 filteredSuggestions.map((suggestion, idx) => (
                   <div key={idx} className="flex items-center gap-3 px-6 py-4 hover:bg-rose-500/10 cursor-pointer transition-colors border-b border-zinc-800/50 last:border-0">
                     <Sparkles size={16} className="text-rose-500" />
                     <span className="font-medium text-white">{suggestion}</span>
                   </div>
                 ))
               ) : (
                 <div className="px-6 py-6 text-center text-zinc-500">
                    Press <span className="font-bold text-white bg-zinc-800 px-2 py-1 rounded">Enter</span> to search the AI Knowledge Base for "{query}"
                 </div>
               )}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto relative z-10">
          <Link href="/call" className="inline-flex h-14 items-center justify-center rounded-full bg-rose-600 px-8 py-3 text-base font-bold text-white shadow-md transition-all hover:bg-rose-500 hover:-translate-y-1">
            Book a Demo
          </Link>
          <Link href="#products" className="inline-flex h-14 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 px-8 py-3 text-base font-medium text-white transition-all hover:bg-zinc-800 hover:-translate-y-1">
            View Our Products
          </Link>
        </div>
      </div>
    </section>
  );
}
