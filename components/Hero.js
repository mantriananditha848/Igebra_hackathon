import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-8 pb-20 md:pt-12 md:pb-32 overflow-hidden flex flex-col justify-center items-center text-center px-6 bg-black">
      
      {/* Background decorations (radial glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dtg0cqxof/image/upload/v1689679123/grid_t1ehmb.svg')] bg-center [mask-image:linear-gradient(180deg,black,rgba(0,0,0,0))] opacity-20 pointer-events-none invert mix-blend-screen" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">

        <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-white max-w-full leading-[1.1] mb-2 whitespace-pre-wrap">
          A Complete AI Ecosystem<br className="hidden md:block" />For K-12 Schools
        </h1>

        <p className="mt-8 max-w-3xl text-lg md:text-xl text-zinc-400 leading-relaxed font-medium">
          Everything a school needs to lead the AI era. Personalised AI companions for every student. Intelligent tools that free teachers to teach. Physical AI labs where ideas come alive. And the infrastructure to run it all — securely, on your terms.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="#contact" className="inline-flex h-14 items-center justify-center rounded-full bg-rose-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-600 hover:scale-105 active:scale-95">
            Schedule a Call
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="#products" className="inline-flex h-14 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm px-8 py-3 text-base font-semibold text-white transition-all hover:bg-zinc-800 hover:border-zinc-600 shadow-sm hover:scale-105 active:scale-95">
            Explore the Ecosystem
          </Link>
        </div>
      </div>
    </section>
  );
}
