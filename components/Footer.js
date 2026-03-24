"use client";

import Link from "next/link";

export default function Footer() {
  const footerLinks = {
    platform: [
      { name: "AI for Schools", href: "#" },
      { name: "Our AI Platform", href: "#products" },
      { name: "AI Projects", href: "#" },
      { name: "Why AI Ready School?", href: "#" },
      { name: "AIRAS", href: "#" },
      { name: "Teacher Workshop", href: "#" },
      { name: "FAQs", href: "#faq" }
    ],
    other: [
      { name: "About us", href: "#" },
      { name: "Testimonials", href: "#trust" },
      { name: "Contact us", href: "#contact" },
      { name: "Our Clients", href: "#" },
      { name: "Blog", href: "#blogs" },
      { name: "Pricing", href: "#pricing" }
    ],
    social: [
      { name: "Instagram", href: "#", icon: "📷" },
      { name: "LinkedIn", href: "#", icon: "🔗" },
      { name: "YouTube", href: "#", icon: "📺" }
    ]
  };

  return (
    <footer className="bg-black pt-24 pb-12 border-t border-zinc-900 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Brand/Powered By */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em]">Powered By</span>
              <div className="text-3xl font-black tracking-tighter text-white hover:text-rose-500 transition-colors cursor-pointer italic">
                learnia.<span className="text-rose-500">ai</span>
              </div>
            </div>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-[200px]">
              The foundation for the next generation of creative builders. 
            </p>
          </div>

          {/* Platform Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-black text-sm uppercase tracking-widest italic border-b border-rose-500/20 pb-4">AI Ready School</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.platform.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-zinc-500 hover:text-rose-500 text-sm font-medium transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-black text-sm uppercase tracking-widest italic border-b border-rose-500/20 pb-4">Other Links</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.other.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-zinc-500 hover:text-rose-500 text-sm font-medium transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Connect */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-black text-sm uppercase tracking-widest italic border-b border-rose-500/20 pb-4">Follow us</h4>
            <div className="flex gap-4">
              {footerLinks.social.map((social, i) => (
                <Link key={i} href={social.href} className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center hover:border-rose-500/50 hover:bg-rose-500/5 transition-all group">
                  <span className="group-hover:scale-110 transition-transform">{social.icon}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
           <Link href="#" className="text-zinc-600 hover:text-rose-500 text-xs font-bold transition-all uppercase tracking-widest">
             Privacy Policy
           </Link>
           <div className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] order-first md:order-last">
             © 2026: LEARNIA.AI
           </div>
        </div>
      </div>
    </footer>
  );
}
