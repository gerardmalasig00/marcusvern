import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Eleanor Rigby",
    role: "Visual Director, VOGUE",
    content: "Working with the team was a revelation. They don't just take photos; they build atmospheres. The crimson aesthetic added a level of prestige our campaign was missing.",
    rating: 5
  },
  {
    name: "James Sterling",
    role: "Founder, Sterling Arch",
    content: "The level of professionalism and the cinematic eye for detail is unmatched. Our architectural portfolio has never looked this sophisticated.",
    rating: 5
  },
  {
    name: "Sienna Miller",
    role: "Private Client",
    content: "A truly editorial experience. They made our private event look like a still from a high-budget film. Unforgettable results.",
    rating: 5
  },
  {
    name: "Victor Von",
    role: "Marketing Head, Zenith Watches",
    content: "Bold, brutalist, and exactly what we needed to disrupt the luxury watch space. The high contrast captures our product's soul.",
    rating: 5
  }
];

export default function TestimonialsPage() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-3xl mb-24">
          <span className="font-display font-bold text-red-700 uppercase tracking-widest text-[0.7rem] mb-4 block">Voices</span>
          <h1 className="font-display font-extrabold text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8">
            REPUTATION <br />
            <span className="text-white/20">IN LIGHT</span>
          </h1>
          <p className="text-white/40 font-display text-base uppercase tracking-widest leading-relaxed">
            Direct feedback from the visionaries and brands who have trusted our lens to define their visual identity.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/5">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#050505] p-12 md:p-20 relative group overflow-hidden">
               {/* Decorative background number */}
               <div className="absolute -top-10 -right-10 text-[15rem] font-display font-extrabold text-white/[0.015] select-none group-hover:text-red-900/[0.04] transition-colors">
                  0{i + 1}
               </div>

               <Quote className="text-red-700 mb-8 opacity-40 group-hover:opacity-100 transition-opacity" size={32} />
               
               <p className="font-serif text-xl md:text-2xl text-white/70 italic leading-relaxed mb-12 relative z-10">
                  "{t.content}"
               </p>

               <div className="flex flex-col gap-2 relative z-10">
                  <h4 className="font-display font-extrabold text-2xl uppercase tracking-tight text-white">{t.name}</h4>
                  <p className="font-display font-bold text-[0.65rem] uppercase tracking-[0.3em] text-red-700">{t.role}</p>
                  
                  <div className="flex gap-1 mt-6">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={12} fill="#B91C1C" className="text-red-700" />
                    ))}
                  </div>
               </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-32 p-12 md:p-24 border border-red-900/30 bg-black text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-red-700/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
            <h3 className="font-display font-extrabold text-4xl md:text-6xl uppercase tracking-tighter mb-10 relative z-10">Ready to be <span className="text-red-700 italic">Framed?</span></h3>
            <a href="/contact" className="relative z-10 inline-block bg-red-700 text-white px-12 py-5 font-display font-bold text-[0.75rem] uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all">
              Start a project
            </a>
        </div>
      </div>
    </div>
  );
}
