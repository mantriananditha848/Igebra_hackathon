"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Is AI Ready School suitable for all grade levels?",
    answer: "Yes, our ecosystem is designed for K-12. Tools like Cypher automatically adapt their language complexity and content safety to match the specific grade level of the student."
  },
  {
    question: "How does Morpheus save teachers time?",
    answer: "Morpheus automates administrative burdens like lesson planning, grading, and worksheet generation. On average, teachers report saving 15+ hours per week, allowing them to focus more on student interaction."
  },
  {
    question: "Is student data safe on your platform?",
    answer: "Data privacy is our top priority. We are fully FERPA and COPPA compliant. With Matrix, schools can even choose to host their AI infrastructure locally to ensure 100% data sovereignty."
  },
  {
    question: "Do we need special hardware to use the NEO lab?",
    answer: "While many of our tools are cloud-based, the NEO Lab does offer optional high-performance AI PCs (Maximus) and teaching robots (Maira) to provide a truly hands-on physical learning experience."
  },
  {
    question: "Can we integrate AI Ready School with our existing LMS?",
    answer: "Absolutely. Our platform is designed to be 'ecosystem-agnostic' and can seamlessly integrate with most modern Learning Management Systems through our secure API layers."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 px-6 bg-black relative">
      {/* Top Divider */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest uppercase text-rose-500 mb-3">Support & Clarity</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight underline decoration-rose-500/30 decoration-4 underline-offset-8">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={`group rounded-2xl border transition-all duration-300 ${
                openIndex === idx ? 'bg-zinc-900/50 border-rose-500/50 shadow-lg shadow-rose-500/5' : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className={`text-lg font-bold transition-colors ${openIndex === idx ? 'text-white' : 'text-zinc-300 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 ml-4 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}>
                  <svg className={`w-6 h-6 ${openIndex === idx ? 'text-rose-500' : 'text-zinc-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-zinc-400 font-medium leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA for untracked questions */}
        <div className="mt-16 p-8 rounded-[2rem] bg-gradient-to-br from-rose-500/10 to-transparent border border-rose-500/20 text-center">
          <h4 className="text-xl font-bold text-white mb-2">Still have questions?</h4>
          <p className="text-zinc-400 mb-6 font-medium">Our team is ready to help you transform your school's future.</p>
          <a href="#contact" className="inline-flex items-center px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all shadow-lg hover:scale-105 active:scale-95">
            Contact Support Team
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
