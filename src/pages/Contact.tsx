import { motion } from 'framer-motion';
import { Instagram, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-brand-cream pt-32 min-h-screen">
      {/* Contact Hero */}
      <section className="relative px-4 md:px-[64px] mb-[120px]">
        <div className="max-w-[1280px] mx-auto rounded-[40px] overflow-hidden relative h-[400px] flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
            alt="Bakery Interior"
          />
          <div className="relative z-10 text-center">
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-serif text-[42px] md:text-[64px] text-white font-bold leading-tight"
            >
              Connect with <br /> the Atelier
            </motion.h1>
            <p className="text-white/60 font-sans text-[16px] md:text-[18px] max-w-sm md:max-w-md mx-auto mt-4 px-4">
              Experience the intersection of traditional Tanzanian baking and contemporary luxury.
            </p>
          </div>
        </div>
      </section>

      {/* Social & Contact Info */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-[64px] grid grid-cols-1 lg:grid-cols-12 gap-16 pb-[120px]">
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left info */}
          <div className="space-y-12">
             <div className="space-y-4">
               <span className="bg-brand-accent/10 text-brand-accent px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Established 2009</span>
               <h2 className="font-serif text-[48px] font-bold text-brand-plum leading-tight">Over 15 years <br /> in business</h2>
               <p className="text-on-surface-variant font-sans leading-relaxed">
                 From our first oven to 7 branches across the city, we have remained dedicated to the art of fine baking and community service.
               </p>
             </div>

             <div className="grid grid-cols-2 gap-8">
               <div>
                 <h4 className="font-sans text-[12px] font-bold text-brand-plum border-b border-brand-plum/10 pb-2 mb-4">Dar es Salaam</h4>
                 <p className="text-[14px] text-on-surface-variant opacity-80">7 Branches spanning the city's heart.</p>
               </div>
               <div>
                 <h4 className="font-sans text-[12px] font-bold text-brand-plum border-b border-brand-plum/10 pb-2 mb-4">Regional Presence</h4>
                 <p className="text-[14px] text-on-surface-variant opacity-80">Mwanza • Dodoma • Mbeya</p>
               </div>
               <div>
                 <h4 className="font-sans text-[12px] font-bold text-brand-plum border-b border-brand-plum/10 pb-2 mb-4">Direct Inquiries</h4>
                 <p className="text-[14px] text-on-surface-variant opacity-80 italic">07673...</p>
               </div>
               <div>
                 <h4 className="font-sans text-[12px] font-bold text-brand-plum border-b border-brand-plum/10 pb-2 mb-4">Digital Home</h4>
                 <p className="text-[14px] text-on-surface-variant opacity-80">www.royaloven.co.tz</p>
               </div>
             </div>
          </div>

          {/* Instagram Widget Style card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#f8f1eb] p-8 md:p-12 rounded-[32px] border border-brand-plum/5 shadow-2xl space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white">
                <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200" alt="Royal Oven Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                 <h3 className="font-serif text-[24px] font-bold text-brand-plum leading-none">@royaloven_tz</h3>
                 <p className="text-on-surface-variant text-[14px]">The Official Instagram</p>
              </div>
              <Instagram className="text-brand-accent" size={24} />
            </div>

            <div className="flex flex-wrap gap-2">
               <span className="bg-white px-4 py-2 rounded-full text-[12px] font-bold">BAKERY 🥐</span>
               <span className="bg-white px-4 py-2 rounded-full text-[12px] font-bold">CAKES 🍰</span>
               <span className="bg-white px-4 py-2 rounded-full text-[12px] font-bold">FOOD 🍟🍿</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400" className="aspect-square rounded-xl object-cover" />
              <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400" className="aspect-square rounded-xl object-cover" />
              <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400" className="aspect-square rounded-xl object-cover" />
            </div>

            <a 
              href="https://www.instagram.com/royalovenbakery_tz/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#1f1a17] text-white py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-[14px] group"
            >
              Follow us on Instagram <Send size={18} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-white py-[80px] md:py-[120px] px-4 md:px-[64px]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <h2 className="font-serif text-[32px] md:text-[48px] font-bold text-brand-plum">Find Our Atelier</h2>
            <a 
              href="https://maps.app.goo.gl/xCta9h6o1qMTBcc77"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-bold border-b border-brand-plum pb-1 cursor-pointer"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="aspect-square md:aspect-[21/9] rounded-[32px] md:rounded-[40px] overflow-hidden bg-surface-container relative">
            <img 
               src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
               className="w-full h-full object-cover grayscale opacity-60"
               alt="Map Background"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-brand-plum text-white px-12 py-10 rounded-2xl text-center shadow-2xl border border-white/20">
                 <div className="w-8 h-8 rounded-full border-2 border-white mx-auto mb-4 flex items-center justify-center">
                   <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                 </div>
                 <h4 className="font-serif text-xl font-bold">ROYAL OVEN</h4>
                 <p className="text-[12px] opacity-70 uppercase tracking-widest mt-1">Dar es Salaam</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
