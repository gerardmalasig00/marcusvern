import Image from "next/image";
import { MoveRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[3/4] overflow-hidden grayscale border border-white/10 group">
             <Image 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976"
                alt="Photographer Portrait"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 border-[20px] border-[#050505] mix-blend-multiply opacity-50"></div>
              <div className="absolute bottom-10 -right-10 transform -rotate-90">
                <span className="font-display font-bold text-[10px] uppercase tracking-[1em] text-white/40">MARCUS VERN | FOUNDER</span>
              </div>
          </div>

          <div>
            <span className="font-display font-bold text-red-700 uppercase tracking-widest text-[0.7rem] mb-4 block">The Story</span>
            <h1 className="font-display font-extrabold text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8">
              CHASING THE <span className="text-red-700">SUBTLE</span> TRUTH
            </h1>
            
            <div className="space-y-6 text-white/40 font-display text-sm uppercase tracking-widest leading-relaxed max-w-xl">
              <p>
                Twelve years of exploring the intersection of light and shadow has taught me one thing: perfection is boring. I look for the cracks, the grain, and the raw emotion that standard photography often filters out.
              </p>
              <p>
                My work is heavily influenced by French New Wave cinema and Japanese brutalist architecture. I believe in high contrast—not just in pixels, but in stories.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-10">
              <div>
                <h4 className="font-display font-bold uppercase tracking-widest text-[0.6rem] text-red-700 mb-4">Core Focus</h4>
                <ul className="text-[0.7rem] space-y-2 uppercase tracking-[0.2em] text-white/60 font-display">
                  <li>Cinematic Portraiture</li>
                  <li>Editorial Fashion</li>
                  <li>Film Noir Direction</li>
                  <li>Urban Landscape</li>
                </ul>
              </div>
              <div>
                <h4 className="font-display font-bold uppercase tracking-widest text-[0.6rem] text-red-700 mb-4">Exhibitions</h4>
                <ul className="text-[0.7rem] space-y-2 uppercase tracking-[0.2em] text-white/60 font-display">
                  <li>Shadows NYC (2022)</li>
                  <li>Crimson Void (2023)</li>
                  <li>Berlin Frame (2024)</li>
                </ul>
              </div>
            </div>

            <a href="/contact" className="inline-flex items-center gap-4 mt-16 group">
                <span className="font-display font-bold text-[0.7rem] uppercase tracking-widest border-b border-red-700 pb-1">Let's collaborate</span>
                <MoveRight size={20} className="text-red-700 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
