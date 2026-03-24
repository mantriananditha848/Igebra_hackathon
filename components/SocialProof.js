"use client";

const stats = [
  { label: "Projects completed", value: "10+" },
  { label: "Client Satisfaction", value: "98%" },
];

const logos = [
  { name: "Meru International School", url: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/68c7173ca337a52aec3a60a0_Group%20704.png" },
  { name: "N.H. Goel World School", url: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/68c7173cab3f53d704f2499f_Group%20702.png" },
  { name: "The Aarambh School", url: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/6914d381d9bd9505b53c1249_school%20logo%204.png" },
  { name: "Universal Public School Delhi", url: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/68c718191ff5ea915d5e5f5e_Group%20714.png" },
];

export default function SocialProof() {
  return (
    <section className="py-20 bg-black relative">
       <div className="max-w-5xl mx-auto px-6">
          {/* Headline */}
          <h2 className="text-3xl md:text-5xl font-extrabold text-center text-white mb-16 tracking-tight">
            Over <span className="text-rose-500">10,000+</span> Students And Teachers Trust Us!
          </h2>

          {/* Stats Bar */}
          <div className="flex flex-col md:flex-row gap-6 mb-20">
            {stats.map((stat, i) => (
              <div key={i} className="flex-1 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center text-center transition-all hover:border-rose-500/30 group">
                <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">{stat.label}</span>
                <span className="text-5xl font-black text-white group-hover:text-rose-500 transition-colors">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Logo Wall - Using a white background capsule for visibility if needed, 
              but these official logos usually have their own backgrounds or are transparent. 
              Applying a light background for safety against our black theme. */}
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
             {logos.map((logo, i) => (
               <div key={i} className="bg-white p-4 rounded-2xl flex items-center justify-center transition-all hover:scale-110 shadow-lg shadow-white/5">
                 <img 
                   src={logo.url}
                   alt={logo.name}
                   className="h-10 md:h-12 w-auto object-contain"
                   title={logo.name}
                 />
               </div>
             ))}
          </div>
       </div>
    </section>
  );
}
