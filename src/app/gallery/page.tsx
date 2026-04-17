"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X } from "lucide-react";

const categories = ["All", "Cinematic", "Portrait", "Commercial", "Travel"];

const galleryItems = [
  { id: 1, category: "Portrait", src: "https://images.unsplash.com/photo-1531746020798-e795c5399c5c", title: "Noir Series 01" },
  { id: 2, category: "Cinematic", src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e", title: "Midnight Rain" },
  { id: 3, category: "Commercial", src: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07", title: "Onyx Collection" },
  { id: 4, category: "Travel", src: "https://images.unsplash.com/photo-1494145904049-0dca59b4bbad", title: "Tokyo Drift" },
  { id: 5, category: "Portrait", src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d", title: "The Architect" },
  { id: 6, category: "Cinematic", src: "https://images.unsplash.com/photo-1478720568477-152d9b164e26", title: "Red Corridor" },
  { id: 7, category: "Commercial", src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", title: "Pure Watch" },
  { id: 8, category: "Travel", src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", title: "Alpine Ghost" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <span className="font-display font-bold text-red-700 uppercase tracking-widest text-[0.7rem] mb-4 block">Portfolio</span>
          <h1 className="font-display font-extrabold text-6xl md:text-8xl lg:text-[10rem] uppercase tracking-tighter leading-none mb-12">
            THE <span className="text-red-700">ARCHIVE</span>
          </h1>
          
          <div className="flex flex-wrap gap-4 md:gap-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-display font-bold text-[0.7rem] uppercase tracking-[0.3em] pb-3 transition-all border-b-2 ${
                  activeCategory === cat ? "border-red-700 text-white" : "border-transparent text-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative aspect-square overflow-hidden bg-[#080808] border border-white/5"
              >
                <Image
                  src={`${item.src}?q=80&w=1000&auto=format&fit=crop`}
                  alt={item.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 cursor-none"
                />
                <div 
                   className="absolute inset-0 bg-red-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none"
                >
                   <Maximize2 size={24} className="text-white scale-50 group-hover:scale-100 transition-transform" />
                </div>
                <div 
                   className="absolute inset-0 cursor-pointer" 
                   onClick={() => setSelectedImage(item.src)}
                />
                <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                   <p className="font-display font-bold text-[9px] uppercase tracking-[0.3em] text-red-700 mb-1">{item.category}</p>
                   <h3 className="font-display font-extrabold text-xl uppercase tracking-tighter text-white">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <div className="relative w-full h-full max-w-5xl max-h-[80vh]">
              <Image 
                src={`${selectedImage}?q=100&w=2000&auto=format&fit=crop`}
                alt="Selected"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
