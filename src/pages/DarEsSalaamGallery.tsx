import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Phone, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const DAR_BRANCHES = [
  { id: 1, name: 'Kawe Branch', location: 'Kawe, Mwai Kibaki Road', phone: '+255 767 335 500', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800' },
  { id: 2, name: 'Kawe Cake Showroom', location: 'Kawe, Mwai Kibaki Road', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1513128034602-7814ccaddd4e?auto=format&fit=crop&q=80&w=800' },
  { id: 3, name: 'Survey Shop', location: 'Kawe, Mwai Kibaki Road', phone: '+255 673 574 937', img: 'https://images.unsplash.com/photo-1544333346-6082264906d9?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: 'Tanki Bovu Shop', sub: 'Mbezi Beach', location: 'Mbezi Beach Tanki bovu', phone: '+255 677 077 805', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
  { id: 5, name: 'Azikiwe Shop', location: 'Kawe, Mwai Kibaki Road', phone: '+255 677 077 809', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800' },
  { id: 6, name: 'City Centre Shop', location: 'Kawe, Mwai Kibaki Road', phone: '+255 677 077 801', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800' },
  { id: 7, name: 'Kimara Shop', location: 'Kimara, Morogoro Road', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1551632432-c735e830119b?auto=format&fit=crop&q=80&w=800' },
  { id: 8, name: 'Tabata Bima Shop', location: 'Tabata Bima', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1582213706041-3568853b0008?auto=format&fit=crop&q=80&w=800' },
  { id: 9, name: 'Tabata Sanene Shop', location: 'Tabata Sanene', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
  { id: 10, name: 'Kunduchi Shop', location: 'Kunduchi Area', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1544787210-22bb1e0591b3?auto=format&fit=crop&q=80&w=800' },
  { id: 11, name: 'Tegeta Shop', location: 'Tegeta Area', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800' },
  { id: 12, name: 'Goba Shop', location: 'Goba Area', phone: '+255 763 454 555', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800' }
];

export default function DarEsSalaamGallery() {
  const formatWhatsApp = (num: string) => {
    return `https://wa.me/${num.replace(/[^0-9]/g, '')}`;
  };

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Gallery Header */}
      <section className="pt-32 pb-16 px-4 md:px-[64px] border-b border-brand-plum/5">
        <div className="max-w-[1280px] mx-auto">
          <Link to="/story" className="inline-flex items-center gap-2 font-sans text-[12px] font-bold text-brand-plum/40 uppercase tracking-widest hover:text-brand-accent transition-colors mb-8 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Story
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-[42px] md:text-[80px] font-bold leading-none text-brand-plum uppercase"
          >
            Dar Es Salaam <br /> <span className="text-brand-accent italic">Ateliers</span>
          </motion.h1>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-[1px] w-24 bg-brand-accent" />
            <span className="font-mono text-[12px] text-brand-plum/40 uppercase tracking-[0.4em]">12 Curation Sites Across the Metropolis</span>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-[80px] px-4 md:px-[64px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {DAR_BRANCHES.map((branch, idx) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-[32px] overflow-hidden border border-brand-plum/5 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={branch.img} 
                  alt={branch.name}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-plum/20 mix-blend-overlay group-hover:opacity-0 transition-opacity" />
                <div className="absolute top-6 left-6">
                   <div className="bg-white/20 backdrop-blur-xl border border-white/30 px-4 py-1 rounded-full">
                      <span className="font-mono text-[10px] text-white font-bold tracking-widest">N° 00{branch.id}</span>
                   </div>
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                   <h3 className="font-serif text-[28px] font-bold text-brand-plum leading-tight mb-2">
                     {branch.name}
                   </h3>
                   {branch.sub && <p className="text-brand-accent font-sans text-[12px] font-bold uppercase tracking-widest mb-1">{branch.sub}</p>}
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-brand-accent shrink-0 mt-1" size={16} />
                    <p className="text-[14px] text-on-surface-variant font-medium leading-relaxed">{branch.location}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-brand-accent shrink-0" size={16} />
                    <p className="text-[14px] text-on-surface-variant font-bold">{branch.phone}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-plum/5 flex items-center justify-between">
                   <a 
                    href={formatWhatsApp(branch.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-brand-plum text-white px-8 py-3 rounded-2xl font-bold text-[12px] uppercase tracking-widest hover:bg-brand-accent transition-all group/btn"
                   >
                     <MessageCircle size={18} className="text-white group-hover/btn:animate-pulse" />
                     Chat on WhatsApp
                   </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Decorative Footer phrase */}
      <section className="py-[120px] text-center">
         <div className="font-script text-[100px] text-brand-plum/10 leading-none select-none">
           Baking Memories Since 2009
         </div>
      </section>
    </div>
  );
}
