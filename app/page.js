import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import SocialProof from "../components/SocialProof";
import Trust from "../components/Trust";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import Blogs from "../components/Blogs";
import Footer from "../components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black font-sans selection:bg-rose-500/30 text-white">
      <Navbar />
      <Hero />
      <Products />
      <SocialProof />
      <Trust />
      <FAQ />
      <Blogs />
      <Pricing />
      
      {/* Footer CTA */}
      <Footer />
    </main>
  );
}
