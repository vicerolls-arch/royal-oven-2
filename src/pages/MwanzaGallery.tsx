import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Phone, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const MWANZA_BRANCHES = [
  { 
    id: 1, 
    name: 'Posta Branch', 
    location: 'Opposite to New Mwanza Hotel', 
    phone: '+255 714 627 406', 
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 2, 
    name: 'Rock City Mall', 
    location: 'Rock City Mall, Mwanza', 
    phone: '+255 714 627 406', 
    img: 'https://images.unsplash.com/photo-1556742049-023b5f123fb4?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 3, 
    name: 'Nyegezi Branch', 
    location: 'Nyegezi, Mwanza', 
    phone: '+255 714 627 406', 
    img: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800' 
  }
];

export default function MwanzaGallery() {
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
            Mwanza <br /> <span className="text-brand-accent italic">Ateliers</span>
          </motion.h1>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-[1px] w-24 bg-brand-accent" />
            <span className="font-mono text-[12px] text-brand-plum/40 uppercase tracking-[0.4em]">The Rock City Selection</span>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-[80px] px-4 md:px-[64px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MWANZA_BRANCHES.map((branch, idx) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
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
                      <span className="font-mono text-[10px] text-white font-bold tracking-widest">MWZ N° 00{branch.id}</span>
                   </div>
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                   <h3 className="font-serif text-[28px] font-bold text-brand-plum leading-tight mb-2">
                     {branch.name}
                   </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-brand-accent shrink-0 mt-1" size={16} />
                    <p className="text-[14px] text-on-surface-variant font-medium">{branch.location}</p>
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
                     WhatsApp Chat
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
           Lake Victoria's Finest Bakery
         </div>
      </section>
    </div>
  );
}
