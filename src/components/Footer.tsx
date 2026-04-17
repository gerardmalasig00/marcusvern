import Link from "next/link";
import { Instagram, Twitter, Youtube, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#050505] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <h3 className="font-display font-extrabold text-4xl mb-6 tracking-tighter uppercase">
              TELL YOUR <span className="text-red-700">STORY</span>
            </h3>
            <p className="text-white/40 max-w-sm font-display text-sm leading-relaxed mb-8 uppercase tracking-wider">
              Capturing the raw, cinematic moments that define your legacy. Based in Vancouver, available worldwide for editorial and private bookings.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-4 border border-white/5 text-white/20 hover:text-red-600 hover:border-red-600 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-4 border border-white/5 text-white/20 hover:text-red-600 hover:border-red-600 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-4 border border-white/5 text-white/20 hover:text-red-600 hover:border-red-600 transition-all">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-[0.3em] text-[0.7rem] mb-6 text-red-700">Company</h4>
            <ul className="flex flex-col gap-4 text-[0.75rem] font-display uppercase tracking-widest text-white/40">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">Story</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-[0.3em] text-[0.7rem] mb-6 text-red-700">Contact</h4>
            <ul className="flex flex-col gap-4 text-[0.75rem] font-display uppercase tracking-widest text-white/40">
              <li>MARCUS@VERN.COM</li>
              <li>+1 (555) 123-4567</li>
              <li>VANCOUVER, BC</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.4em] mb-4 md:mb-0 font-display">
            © {new Date().getFullYear()} MARCUS VERN. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2 text-white/10">
            <Camera size={14} className="text-red-900" />
            <span className="text-[9px] uppercase tracking-widest font-display">Production by Antigravity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
