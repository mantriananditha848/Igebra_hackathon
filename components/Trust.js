"use client";

import { useState, useEffect } from "react";

const reviews = [
  {
    role: "Educator",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d9ff657da1197e7698_t1.png",
    hook: "Best Solution for Busy teachers!",
    context: "The AI-Ready School App helped Mansi streamline her daily workload and create engaging, student-friendly materials.",
    quote: "The AI-Ready School App is a game-changer. It simplifies routine tasks like generating worksheets, lesson plans, and assignments, while also helping us create engaging content—images, videos, and presentations—that make complex topics easier to teach. It’s a huge relief for educators juggling multiple responsibilities.",
    author: "Mansi",
    school: "Primary School Educator"
  },
  {
    role: "Curriculum Coordinator",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d9e2a4935924ac904b_t2.png",
    hook: "Lesson planning in minutes.",
    context: "The platform helped Shraddha create personalized, resource-rich lesson plans while simplifying her workflow.",
    quote: "This AI-driven platform has truly impressed me with its efficiency. It lets me create personalized lesson plans with subtopics, worksheets, anchor charts, and video links—all tailored to the number of days I need. It’s streamlined both planning and execution, and feels like having multiple search engines rolled into one smart teaching assistant.",
    author: "Shraddha",
    school: "Middle School Teacher"
  },
  {
    role: "Senior Instructor",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d9ca48f6caa7f4b7e1_t3.png",
    hook: "Saves hours on presentations",
    context: "The platform helped Sandeep streamline his teaching workflow and create impactful slide presentations with ease.",
    quote: "This AI platform has exceeded my expectations. It’s saved me countless hours and made lesson prep far more efficient. The slides presentation feature, in particular, has transformed how I teach—making complex topics easier to present and understand.",
    author: "Sandeep",
    school: "High School Faculty"
  },
  {
    role: "Math Dept. Head",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d9fa5aa58227eaeba0_t4.png",
    hook: "Create math content in minutes.",
    context: "Workshops and community access helped Ankit refine his teaching and stay ahead in edtech trends.",
    quote: "Participating in AI Ready School workshops and joining The GenAI Club gave me practical insights that transformed my teaching approach. The platform’s tools and resources make lessons more engaging, and the intuitive interface makes it easy to access everything from planning tips to professional development.",
    author: "Ankit",
    school: "Mathematics Educator"
  },
  {
    role: "Science Educator",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d93ac0b28e031f0d1f_t5.png",
    hook: "Boosts student engagement.",
    context: "The platform helped Vrishali save time on planning and deliver more interactive, personalized lessons.",
    quote: "The AI-Ready School platform has reduced the time I spend on lesson planning, worksheets, and evaluations. It lets me create personalized content and interactive visuals that make complex science topics easier to teach—and far more engaging for my students.",
    author: "Vrishali",
    school: "Science Department"
  },
  {
    role: "Student",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d9884ae8d5c108db17_t6.png",
    hook: "Makes math fun and easy to learn!",
    context: "Kinaisha used the platform to understand algebra effortlessly through engaging, interactive learning.",
    quote: "I really enjoyed learning algebra and found the concepts easy to understand. This website made learning fun and engaging, helping me grasp the topics effortlessly. Thank you for making math so interesting!",
    author: "Kinaisha",
    school: "8th Grade Student"
  },
  {
    role: "Student",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/691452d950d6cbe430fa7b39_t7.png",
    hook: "Makes history lectures less boring!",
    context: "Shaurya uses the platform to prepare for exams more effectively with interactive, AI-powered tools.",
    quote: "I was exploring new AI tools and tried the AI Ready Schools website—and I was truly impressed! It offers powerful features that make studying and exam prep easier, faster, and more engaging. It’s an incredible resource for students looking to boost their learning experience.",
    author: "Shaurya",
    school: "High School Student"
  },
  {
    role: "High School History",
    avatar: "https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/6914493ebbafbdd8f0c612aa_31f11730e32e5ddd9d132100c412b882_Avatar%203.png",
    hook: "Bringing historical events to life.",
    context: "David uses AI tools to create immersive historical simulations.",
    quote: "Being able to generate dynamic, interactive lesson plans on the fly keeps my students completely engaged. The AI doesn't replace my teaching; it amplifies it and gives me my weekends back.",
    author: "David Chen",
    school: "Pioneer High School"
  }
];

export default function Trust() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeReview = reviews[currentIndex];

  return (
    <section id="trust" className="py-24 px-6 relative overflow-hidden bg-black pt-32">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
        
        <div className="text-sm font-bold tracking-widest uppercase text-rose-500 mb-2">Success Stories</div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-12 text-center">
          Loved by Educators.
        </h2>

        {/* Dynamic Auto-Rotating Review Card */}
        <div className="w-full transition-all duration-500 px-2 md:px-0">
          <div className="bg-zinc-950/80 border border-zinc-800 shadow-xl shadow-black/50 rounded-[1.5rem] p-6 md:p-8 flex flex-col md:flex-row gap-8 w-full max-w-4xl mx-auto transform transition-all duration-500 hover:border-zinc-700">
            
            {/* Left Side: Profile & Hook */}
            <div className="md:w-5/12 flex flex-col justify-center">
              <img src={activeReview.avatar} alt={activeReview.author} className="w-16 h-16 rounded-full mb-5 object-cover border-2 border-zinc-800" />
              <span className="text-[10px] sm:text-xs font-bold text-rose-500 uppercase mb-2">
                {activeReview.role}
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 leading-tight tracking-tight">
                {activeReview.hook}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
                {activeReview.context}
              </p>
            </div>

            {/* Right Side: Quote Box */}
            <div className="md:w-7/12 bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 md:p-8 flex flex-col justify-center relative">
              <svg className="absolute top-4 left-4 w-6 h-6 text-zinc-700/50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-zinc-200 font-medium text-sm md:text-base leading-relaxed mb-6 relative z-10 pt-2">
                "{activeReview.quote}"
              </p>
              <div className="mt-auto border-t border-zinc-800 pt-4">
                <div className="font-bold text-white text-sm">{activeReview.author}</div>
                <div className="text-xs text-zinc-400 font-medium mt-0.5">{activeReview.school}</div>
              </div>
            </div>

          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center items-center gap-2 mt-10">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-rose-500' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Decorative Blob */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-rose-500/10 blur-[80px] rounded-full pointer-events-none" />
    </section>
  );
}
