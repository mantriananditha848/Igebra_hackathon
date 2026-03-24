"use client";

import Image from "next/image";

const blogs = [
  {
    title: "Teacher First: How AI Should Empower Educators, Not Replace Them",
    excerpt: "Teacher-first AI handles the mechanical 53% of an educator's workload—lesson planning, content creation, and administrative reporting—to return time for the irreplaceable human dimensions of teaching.",
    image: "https://cdn.prod.website-files.com/66cae7289ee76fb750eb2679/6799014603e8fd3f5c0c9cb0_AIRS%20Teacher%20first%20banner.png",
    link: "/blog/teacher-first",
    category: "Philosophy"
  },
  {
    title: "Why AI Should Make Children Think, Not Give Them Answers",
    excerpt: "Answering every question bypasses the brain's learning mechanism. Learn why AI should be a Socratic tutor that asks the right questions rather than just providing answers.",
    image: "https://cdn.prod.website-files.com/68d6ca4f7a6c4667719b3e18/69b98d2f943f889b0c3a01a8_ChatGPT%20Image%20Mar%2017%2C%202026%2C%2009_24_24%20AM-p-500.png",
    link: "/blog/why-ai",
    category: "Learning"
  },
  {
    title: "What 1,000+ Visitors at India AI Impact Summit Taught Us",
    excerpt: "We spent three days talking to over 1,000 school leaders at the India AI Impact Summit. Here are the seven most common questions they asked about safety and outcomes.",
    image: "https://cdn.prod.website-files.com/68d6ca4f7a6c4667719b3e18/69bd4becbc8c1da49deacd90_CITY%20FINALE%20-%20DELHI%20(1).jpg-p-500.jpeg",
    link: "/blog/summit-insights",
    category: "Events"
  }
];

export default function Blogs() {
  return (
    <section id="blogs" className="py-24 px-6 bg-black relative">
       {/* Top Divider */}
       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

       <div className="max-w-7xl mx-auto">
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
           <div className="max-w-2xl">
             <h2 className="text-sm font-black tracking-[0.3em] uppercase text-rose-500 mb-4">Insights & Updates</h2>
             <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none italic uppercase">
               The <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">AI Frontier</span>
             </h3>
           </div>
           <a 
             href="https://www.aireadyschool.com/blog" 
             target="_blank" 
             rel="noopener noreferrer"
             className="text-rose-500 font-bold flex items-center gap-2 hover:gap-3 transition-all group"
           >
             View all insights
             <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
             </svg>
           </a>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           {blogs.map((blog, i) => (
             <article 
               key={i} 
               className="group relative flex flex-col h-full bg-zinc-950 border border-zinc-900 rounded-[2.5rem] overflow-hidden hover:border-rose-500/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(244,63,94,0.1)]"
             >
                <div className="relative aspect-[16/10] overflow-hidden">
                   <img 
                     src={blog.image} 
                     alt={blog.title}
                     className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                   />
                   <div className="absolute top-6 left-6 px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                      <span className="text-xs font-bold text-rose-500 uppercase tracking-widest">{blog.category}</span>
                   </div>
                </div>

                <div className="p-8 flex flex-col flex-1">
                   <h4 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-rose-400 transition-colors">
                     {blog.title}
                   </h4>
                   <p className="text-zinc-400 font-medium leading-relaxed mb-8 flex-1">
                     {blog.excerpt}
                   </p>
                   
                   <a 
                     href={blog.link} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="mt-auto inline-flex items-center text-white font-bold gap-2 group/btn"
                   >
                     <span className="relative">
                       Read full blog
                       <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-rose-500 group-hover/btn:w-full transition-all duration-300"></span>
                     </span>
                     <svg className="w-4 h-4 text-rose-500 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                     </svg>
                   </a>
                </div>
             </article>
           ))}
         </div>
       </div>
    </section>
  );
}
