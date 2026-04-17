"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Mail, Instagram } from "lucide-react";
import { motion } from "motion/react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "Editorial Inquiry",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate API call
    setTimeout(() => {
      setStatus("sent");
      setFormState({ name: "", email: "", subject: "Editorial Inquiry", message: "" });
    }, 2000);
  };

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="font-display font-bold text-red-700 uppercase tracking-widest text-[0.7rem] mb-4 block">Inquiry</span>
            <h1 className="font-display font-extrabold text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-12">
              LET'S CREATE <br />
              <span className="text-red-700">EXTERNITY</span>
            </h1>
            
            <div className="space-y-12 mb-16">
              <div className="flex gap-6 items-start">
                <div className="p-4 border border-white/5 text-red-700">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-[0.6rem] uppercase tracking-widest text-white/30 mb-2">Email us</h4>
                  <p className="text-lg font-display font-extrabold uppercase tracking-tight">MARCUS@VERN.COM</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-4 border border-white/5 text-red-700">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-[0.6rem] uppercase tracking-widest text-white/30 mb-2">Call us</h4>
                  <p className="text-lg font-display font-extrabold uppercase tracking-tight">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-4 border border-white/5 text-red-700">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-[0.6rem] uppercase tracking-widest text-white/30 mb-2">Location</h4>
                  <p className="text-lg font-display font-extrabold uppercase tracking-tight">VANCOUVER, BRITISH COLUMBIA</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-center">
               <span className="font-display font-bold text-[9px] uppercase tracking-[0.6em] text-white/20">Social Connect</span>
               <div className="h-px flex-grow bg-white/5"></div>
               <a href="#" className="text-white/20 hover:text-red-700 transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          <div className="bg-[#080808] p-8 md:p-14 border border-white/5 relative">
            {status === "sent" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-red-700 rounded-full flex items-center justify-center mb-8">
                  <Send size={24} className="text-white" />
                </div>
                <h3 className="font-display font-extrabold text-4xl uppercase mb-4 tracking-tighter">Message Received</h3>
                <p className="text-white/40 font-display text-xs uppercase tracking-widest max-w-[240px] mx-auto">
                  Our studio will review your inquiry and get back to you within 24-48 hours.
                </p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-14 font-display font-bold text-[0.7rem] uppercase tracking-widest text-red-700 border-b border-red-700 pb-1"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-3">
                    <label className="font-display font-bold text-[0.65rem] uppercase tracking-[0.2em] text-white/30">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="ALEX VANE"
                      className="bg-transparent border-b border-white/5 py-4 focus:border-red-700 outline-none transition-colors text-white placeholder:text-white/10 font-display uppercase text-sm tracking-widest"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="font-display font-bold text-[0.65rem] uppercase tracking-[0.2em] text-white/30">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="ALEX@EXAMPLE.COM"
                      className="bg-transparent border-b border-white/5 py-4 focus:border-red-700 outline-none transition-colors text-white placeholder:text-white/10 font-display uppercase text-sm tracking-widest"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="font-display font-bold text-[0.65rem] uppercase tracking-[0.2em] text-white/30">Subject</label>
                  <select 
                    className="bg-transparent border-b border-white/5 py-4 focus:border-red-700 outline-none transition-colors text-white font-display uppercase text-sm tracking-widest appearance-none cursor-pointer"
                    value={formState.subject}
                    onChange={(e) => setFormState({...formState, subject: e.target.value})}
                  >
                    <option className="bg-black">Editorial Inquiry</option>
                    <option className="bg-black">Wedding Booking</option>
                    <option className="bg-black">Commercial Shoot</option>
                    <option className="bg-black">Private Workshop</option>
                  </select>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="font-display font-bold text-[0.65rem] uppercase tracking-[0.2em] text-white/30">Your Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="TELL US ABOUT YOUR VISION..."
                    className="bg-transparent border-b border-white/5 py-4 focus:border-red-700 outline-none transition-colors text-white placeholder:text-white/10 font-display uppercase text-sm tracking-widest resize-none"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                </div>

                <button 
                  disabled={status === "sending"}
                  type="submit"
                  className="w-full bg-red-700 text-white py-6 font-display font-extrabold text-xl uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-6 group disabled:opacity-50"
                >
                  {status === "sending" ? "Dispatching..." : (
                    <>
                      Send Message
                      <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
