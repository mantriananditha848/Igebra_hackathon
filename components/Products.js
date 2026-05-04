"use client";

import Link from "next/link";
import { useState } from "react";

const products = [
  { 
    name: "Cypher", 
    role: "STUDENT LEARNING COMPANION",
    desc: "Cypher makes sure students ask honest brave and thoughtful questions rather than just feeding them answers. Personalized AI tutoring that adapts to each student's pace, ensuring no one falls behind.",
    features: [
      "Understands How Students Learn",
      "Guides Thinking, Not Answers",
      "Personalized Learning Support",
      "Built For Responsible AI Learning"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "bg-rose-500/10 text-rose-500",
    accent: "text-rose-500",
    borderBtn: "border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white",
    image: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698aea6fdf07b4ad70f1a20b_0ebfdfbb8c7f18328f10d6668e365681_newhomecypher.png",
    link: "/products/cypher",
    detailedInfo: {
      tagline: "Your Personal 24/7 AI Tutor",
      overview: "Cypher doesn't just hand students answers. Instead, it acts as a Socratic guide, understanding a student's individual learning speed and asking prompt questions to help them arrive at the correct answer themselves.",
      benefits: [
        { title: "Socratic Method", text: "Prompts students to think critically." },
        { title: "Adaptable Pacing", text: "Slows down for complex subjects automatically." },
        { title: "Safe & Guardrailed", text: "Ensures age-appropriate interactions at all times." }
      ],
      stats: "93% of students using Cypher reported increased confidence in STEM subjects over one academic term."
    }
  },
  { 
    name: "Morpheus", 
    role: "AI TEACHING AGENT",
    desc: "Automates grading, generates dynamic lesson plans, and acts as a 24/7 assistant to reduce teacher workload and burnout. Creating more time for real human connections.",
    features: [
      "Instant Lesson Plan Generation",
      "Automated Grading & Feedback",
      "Identifies Student Knowledge Gaps",
      "24/7 Co-Teaching Assistant"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "bg-rose-500/10 text-rose-500",
    accent: "text-rose-500",
    borderBtn: "border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white",
    image: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698aec2dbe07e5d9c82f23f1_8107daab403fd03c44f2961411a40c2d_new%20home%20morph.png",
    link: "/products/morpheus",
    detailedInfo: {
      tagline: "Eradicate Teacher Burnout",
      overview: "Morpheus empowers educators by automating the most tedious administrative tasks. From drafting customized lesson plans aligned to state standards, to instant exam grading.",
      benefits: [
        { title: "One-Click Lessons", text: "Generate comprehensive plans instantly." },
        { title: "Smart Grading", text: "Scan and grade written assignments within seconds." },
        { title: "Gap Analytics", text: "Automatically maps class-wide knowledge gaps." }
      ],
      stats: "Saves the average educator up to 15 hours a week in grading and administrative prep."
    }
  },
  { 
    name: "Zion", 
    role: "AI TOOL SUITE",
    desc: "A powerful, unified dashboard of specialized AI utilities for school administration, parent communication, and scheduling. All from a single control center.",
    features: [
      "Unified Admin Dashboard",
      "Smart Parent Communication",
      "Automated Timetable Scheduling",
      "School-Wide Analytics"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    color: "bg-rose-500/10 text-rose-500",
    accent: "text-rose-500",
    borderBtn: "border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white",
    image: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698b005afc4ac853a29b236a_131e29985dff56d505a5dd88d9ddbadd_newhome%20zion.png",
    link: "/products/zion",
    detailedInfo: {
      tagline: "The Administrator's Command Center",
      overview: "Zion brings every operational metric into a beautiful, easy-to-use central dashboard. Manage school calendars, dynamically optimize timetables to prevent conflicts, and translate parent communications seamlessly.",
      benefits: [
        { title: "Dynamic Timetables", text: "AI-based scheduling to optimize room and teacher availability." },
        { title: "Parent Connectivity", text: "Auto-translates school updates to over 40 languages." },
        { title: "Attendance Tracking", text: "Predictive analytics to identify at-risk trends." }
      ],
      stats: "Reduced scheduling conflicts by 99% across 500+ deployed district campuses."
    }
  },
  { 
    name: "NEO", 
    role: "AI INNOVATION LAB",
    desc: "Hands-on physical and digital environments where students learn to build, prompt, and understand AI technologies rather than just consuming them blindly.",
    features: [
      "Interactive Physical Labs",
      "Prompt Engineering Courses",
      "AI Build Challenges",
      "Safe Experimentation Sandboxes"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "bg-rose-500/10 text-rose-500",
    accent: "text-rose-500",
    borderBtn: "border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white",
    image: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698b005bdadd2b06246d9a70_ad312f396b29a851ba356c32b594df78_newhome%20neo.png",
    link: "/products/neo",
    detailedInfo: {
      tagline: "Next-Gen Maker Spaces",
      overview: "NEO isn't just software; it's a comprehensive pedagogy for bringing hands-on AI literacy into schools. Students move beyond using AI, learning how to engineer prompts and build their own micro-models.",
      benefits: [
        { title: "Hardware Integration", text: "Connects with IoT and robotics lab equipment." },
        { title: "Prompt Hackathons", text: "Gamified learning modules for advanced reasoning." },
        { title: "Career Readiness", text: "Prepares students for a rapidly evolving job market." }
      ],
      stats: "Empowering 100,000+ students with practical, hands-on Artificial Intelligence fluency."
    }
  },
  { 
    name: "Matrix", 
    role: "AI INFRASTRUCTURE",
    desc: "The secure, scalable backbone that hosts and connects all AI operations, ensuring strict student data privacy and district-level compliance.",
    features: [
      "End-To-End Encryption",
      "Strict Data Privacy Compliance",
      "Scalable District Hosting",
      "Seamless Ecosystem Integration"
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: "bg-rose-500/10 text-rose-500",
    accent: "text-rose-500",
    borderBtn: "border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1000&q=80",
    link: "/products/matrix",
    detailedInfo: {
      tagline: "The Unbreakable District Backbone",
      overview: "Matrix is the foundational invisible layer that powers the entire AI Ready School ecosystem. It ensures every single piece of data is encrypted, anonymized, and completely isolated to your district.",
      benefits: [
        { title: "Zero Trust Architecture", text: "Uncompromising security standards for K-12 data." },
        { title: "Local Deployment", text: "Can be hosted entirely on internal district servers." },
        { title: "Regulatory Compliance", text: "FERPA, COPPA, and GDPR certified off-the-shelf." }
      ],
      stats: "Processed over 5 million educational prompts securely without a single data breach."
    }
  },
];

export default function Products() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const activeProduct = products[currentIndex];

  return (
    <section id="products" className="pt-12 pb-24 px-6 relative bg-black">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
          <div className="text-sm font-bold tracking-widest uppercase text-rose-500 mb-2">Our Solutions</div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            The Complete AI Ecosystem
          </h2>
          <p className="max-w-2xl text-lg text-zinc-400 font-medium">
            More than just tools—a robust, interconnected suite of 5 core products 
            designed to transform how schools teach, learn, and operate.
          </p>
        </div>

        {/* Singular Card Carousel Area */}
        <div className="relative flex items-center justify-center mt-6">
          
          {/* Left Navigation Arrow */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 md:-left-4 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-zinc-800 text-white shadow-lg hover:bg-zinc-700 transition active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Active Card Container */}
          <div className="w-full max-w-4xl transition-all duration-500 px-4 md:px-6 group">
            <div className="bg-zinc-950/80 border border-zinc-800 shadow-xl shadow-black/50 rounded-[1.5rem] overflow-hidden flex flex-col md:flex-row transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:border-zinc-600">
              
              {/* Left Side (Content) */}
              <div className="p-5 md:p-7 md:w-[55%] flex flex-col justify-center">
                <span className={`text-[10px] sm:text-xs font-bold tracking-widest ${activeProduct.accent} mb-2 uppercase`}>
                  {activeProduct.role}
                </span>
                
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-1.5 rounded-lg scale-75 ${activeProduct.color}`}>
                    {activeProduct.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{activeProduct.name}</h3>
                </div>

                <p className="text-zinc-400 font-medium leading-snug mb-4 text-xs sm:text-sm">
                  {activeProduct.desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {activeProduct.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-zinc-300 font-medium text-xs sm:text-sm">
                      <svg className={`w-3.5 h-3.5 mr-2.5 shrink-0 ${activeProduct.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                 <div className="mt-auto">
                  {activeProduct.link ? (
                    <Link 
                      href={activeProduct.link}
                      className={`inline-flex items-center px-4 py-2 rounded-lg border-2 text-xs font-bold transition-all ${activeProduct.borderBtn}`}
                    >
                      Know more
                      <svg className="w-3.5 h-3.5 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ) : (
                    <button 
                      onClick={() => setSelectedProduct(activeProduct)} 
                      className={`inline-flex items-center px-4 py-2 rounded-lg border-2 text-xs font-bold transition-all ${activeProduct.borderBtn}`}
                    >
                      Know more
                      <svg className="w-3.5 h-3.5 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Side (Graphic Area) */}
              <div className="md:w-[45%] bg-zinc-900 border-t md:border-t-0 md:border-l border-zinc-800 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dtg0cqxof/image/upload/v1689679123/grid_t1ehmb.svg')] bg-center opacity-10 pointer-events-none invert mix-blend-screen" />
                
                <div className="relative z-10 w-full h-full min-h-[180px] bg-black/40 rounded-xl border border-zinc-800 shadow-2xl flex flex-col overflow-hidden">
                  {/* Fake UI window header */}
                  <div className="h-6 border-b border-zinc-800 flex items-center px-3 gap-1.5 bg-zinc-950">
                    <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                    <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                    <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                  </div>
                  {/* Large Center Image representing the product */}
                  <div className={`flex-1 flex items-center justify-center p-0 overflow-hidden bg-black/60`}>
                    <img 
                      src={activeProduct.image} 
                      alt={`${activeProduct.name} Preview`} 
                      className="w-full h-full object-cover opacity-90 transition-all duration-700 hover:scale-105 hover:opacity-100"
                    />
                  </div>
                </div>
              </div>
              
            </div>
          </div>

          {/* Right Navigation Arrow */}
          <button 
            onClick={nextSlide}
            className="absolute right-0 md:-right-4 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-zinc-800 text-white shadow-lg hover:bg-zinc-700 transition active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-rose-500 scale-125' : 'bg-zinc-700 hover:bg-zinc-500'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Product Details Full-Screen Modal Overlay */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setSelectedProduct(null)}
          ></div>
          
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl flex flex-col transform transition-all animate-in fade-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Hero Image */}
            <div className="w-full h-48 md:h-64 relative border-b border-zinc-900 bg-zinc-900/50 flex items-center justify-center overflow-hidden">
               <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover opacity-60 mix-blend-screen object-top" />
               <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
               <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 ${selectedProduct.accent}`}>
                    {selectedProduct.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{selectedProduct.name}</h2>
                    <span className={`text-xs md:text-sm font-bold tracking-widest uppercase ${selectedProduct.accent}`}>{selectedProduct.role}</span>
                  </div>
               </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-10 flex flex-col gap-8 md:gap-10">
              {/* Top Description Area */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-100 mb-3">{selectedProduct.detailedInfo.tagline}</h3>
                <p className="text-zinc-400 font-medium leading-relaxed md:text-lg">
                  {selectedProduct.detailedInfo.overview}
                </p>
              </div>

              {/* Three-Column Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {selectedProduct.detailedInfo.benefits.map((benefit, i) => (
                  <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-4 ${selectedProduct.color}`}>
                      <span className="font-bold">{i+1}</span>
                    </div>
                    <h4 className="font-bold text-zinc-200 mb-2">{benefit.title}</h4>
                    <p className="text-sm text-zinc-400">{benefit.text}</p>
                  </div>
                ))}
              </div>

              {/* Stats & Call to action */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl p-6 md:p-8">
                <div className="flex-1">
                  <svg className="w-8 h-8 text-rose-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <p className="text-rose-100 font-medium">{selectedProduct.detailedInfo.stats}</p>
                </div>
                <div>
                  <Link href="#contact" onClick={() => setSelectedProduct(null)} className="flex items-center justify-center px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all shadow-lg hover:shadow-rose-500/25">
                    Deploy {selectedProduct.name} Now
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
