import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Menu() {
  const { t } = useTranslation();

  const CATEGORIES = [
    { name: 'BURGER', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop' },
    { name: 'PIZZA', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop' },
    { name: 'CAKE', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop' },
    { name: 'SMOOTHIE', img: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?q=80&w=800&auto=format&fit=crop' },
    { name: 'TEA', img: 'https://images.unsplash.com/photo-1544787210-22bb1e0591b3?q=80&w=800&auto=format&fit=crop' },
    { name: 'MILK SHAKES', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop' },
    { name: 'HOT SNACKS', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop' }
  ];

  return (
    <div className="bg-brand-plum min-h-screen text-white pt-32 pb-24 px-4 md:px-[64px]">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Intro */}
        <div className="text-center mb-24 space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-[42px] md:text-[80px] font-bold leading-none tracking-tighter uppercase"
          >
            ROYAL OVEN <br /> <span className="text-brand-accent italic">{t('menu.subtitle')}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-mono text-[10px] md:text-[12px] tracking-[0.4em] text-white/40 uppercase max-w-2xl mx-auto"
          >
            {t('menu.title')}
          </motion.p>
        </div>

        {/* Art Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-24">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-cream/5 border border-white/5 group-hover:border-white/20 transition-all duration-700">
                {/* "Frame" Overlay */}
                <div className="absolute inset-0 border-[20px] border-transparent group-hover:border-white/5 transition-all duration-700 z-10" />
                
                <img 
                  src={cat.img} 
                  alt={cat.name}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 group-hover:scale-110"
                />
                
                {/* Spotlight effect */}
                <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                  <div className="overflow-hidden">
                    <motion.div className="flex items-center gap-4">
                      <div className="h-[1px] w-8 bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                      <span className="font-mono text-[9px] tracking-widest text-brand-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500">EXHIBIT N° 00{idx + 1}</span>
                    </motion.div>
                    <h3 className="font-serif text-[32px] font-bold uppercase tracking-tight group-hover:translate-y-[-4px] transition-transform duration-500">
                      {cat.name}
                    </h3>
                  </div>
                </div>
              </div>
              
              {/* Exhibit Label */}
              <div className="mt-6 flex justify-between items-baseline border-t border-white/10 pt-4">
                 <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest leading-none">Curated Category</span>
                 <ArrowRight size={14} className="text-brand-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
