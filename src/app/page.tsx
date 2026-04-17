import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-10 overflow-hidden border-b border-white/5">
        <div className="relative z-10 max-w-[1400px] mx-auto w-full group">
          <div className="flex flex-col mb-4">
             <span className="font-display font-extrabold text-[0.7rem] uppercase tracking-[0.4em] text-red-700 animate-pulse">
               Cinematic Storyteller
             </span>
          </div>
          
          <h1 className="font-display font-extrabold text-[12vw] sm:text-[10vw] md:text-[160px] leading-[0.82] tracking-tight-extreme uppercase mb-4 transition-all group-hover:text-red-700/80">
            MARCUS<br />
            <span className="relative">
               VERN
               <div className="absolute -right-20 top-1/2 w-40 h-px bg-red-700 hidden lg:block" />
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mt-4">
            <p className="font-serif italic text-2xl md:text-3xl text-white/40 max-w-md leading-tight">
              Documenting the tension between high-fashion and raw human narratives.
            </p>
            
            <Link 
              href="/contact"
              className="px-12 py-6 bg-red-700 text-white font-display font-bold uppercase tracking-[0.4em] text-[0.8rem] hover:bg-white hover:text-black transition-all w-fit"
            >
              Request Inquiry
            </Link>
          </div>
        </div>

        {/* Featured Preview Box from Design */}
        <div className="absolute -right-10 bottom-20 w-[420px] h-[520px] border border-white/10 overflow-hidden z-0 hidden xl:block opacity-60 hover:opacity-100 transition-opacity">
           <Image
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071"
            alt="Editorial Preview"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-red-950/20 mix-blend-overlay"></div>
        </div>

        {/* Coordinates and Indicators from Design */}
        <div className="absolute bottom-10 left-10 font-mono text-[10px] uppercase tracking-[0.34em] text-white/40">
           40.7128° N, 74.0060° W — EST. 2014
        </div>
        
        <div className="absolute right-10 top-1/2 -translate-y-1/2 writing-vertical font-display text-[10px] uppercase tracking-[0.5em] text-red-700 hidden md:block">
           PORTFOLIO VOLUME IV — 2026
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-32 px-6 bg-[#080808] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div>
              <span className="font-display font-bold text-red-600 uppercase tracking-widest text-[0.7rem] mb-4 block">Selected Works</span>
              <h2 className="font-display font-extrabold text-5xl md:text-7xl uppercase tracking-tighter">Featured <span className="text-white/20">Albums</span></h2>
            </div>
            <Link href="/gallery" className="font-display font-bold text-[0.7rem] uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors pb-2 border-b border-white/20">
              Browse All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Album 1 */}
            <Link href="/gallery" className="group relative aspect-[4/5] overflow-hidden border border-white/5">
              <Image 
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070"
                alt="Editorial"
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-10 left-10">
                <span className="font-display font-bold text-[0.7rem] text-red-600 uppercase tracking-widest block mb-2">01. Editorial</span>
                <h3 className="font-display font-extrabold text-4xl uppercase tracking-tight">Urban Solitude</h3>
              </div>
            </Link>

            {/* Album 2 */}
            <Link href="/gallery" className="group relative aspect-[4/5] overflow-hidden mt-0 md:mt-20 border border-white/5">
              <Image 
                src="https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?q=80&w=1976"
                alt="Cinematic"
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-10 left-10">
                <span className="font-display font-bold text-[0.7rem] text-red-600 uppercase tracking-widest block mb-2">02. Cinematic</span>
                <h3 className="font-display font-extrabold text-4xl uppercase tracking-tight">Neon Dreams</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-extrabold text-white/[0.02] whitespace-nowrap select-none uppercase tracking-tighter">
          MARCUS VERN
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <p className="font-display font-bold text-[0.7rem] text-red-600 uppercase tracking-[0.4em] mb-12">The Philosophy</p>
          <blockquote className="font-serif italic text-4xl md:text-6xl text-white/80 leading-tight mb-12">
            "Photography is not about what is <span className="text-red-700">seen</span>, but how we choose to <span className="opacity-40">remember</span> the light."
          </blockquote>
          <div className="w-12 h-0.5 bg-red-600 mx-auto"></div>
        </div>
      </section>
    </div>
  );
}
