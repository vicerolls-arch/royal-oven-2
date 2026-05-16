import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=2000" 
            alt="Artisanal Bakery"
            className="w-full h-full object-cover brightness-75 scale-105"
          />
        </div>
        
        <div className="relative z-10 text-white px-4 md:px-[64px] max-w-[1280px] mx-auto w-full mt-12 md:mt-24">
          <h1 className="font-serif text-[42px] sm:text-[60px] md:text-[120px] leading-[0.9] font-bold uppercase">
            {String(t('home.hero.title', 'ROYAL OVEN FOODS')).split(' ').slice(0, 2).join(' ')} <br /> {String(t('home.hero.title', 'ROYAL OVEN FOODS')).split(' ').slice(2).join(' ')}
          </h1>
          
          <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="flex items-center gap-4"
            >
              <div className="h-[1px] w-8 md:w-12 bg-white/40" />
              <span className="font-sans text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] opacity-80">
                {t('home.hero.tagline')}
              </span>
            </motion.div>
            
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="max-w-[400px] text-left md:text-right"
            >
              <span className="text-[10px] font-mono opacity-50 block mb-2">MICRORIT N° 082 |</span>
              <p className="text-[14px] md:text-[18px] font-serif leading-tight italic">
                {t('home.hero.subtitle')}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Carousel indicators/scroll hint */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-8 h-[2px] bg-white" />
          <div className="w-4 h-[2px] bg-white/20" />
          <div className="w-4 h-[2px] bg-white/20" />
        </div>
      </section>

      {/* Signature Collections Section */}
      <section className="bg-white py-[100px] md:py-[180px] px-4 md:px-[64px]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-plum/40 mb-6 block">Curated Excellence</span>
              <h2 className="font-serif text-[48px] md:text-[64px] leading-[1.1] font-bold text-brand-plum uppercase">
                Discover our <br /> <span className="italic font-script normal-case text-brand-accent tracking-normal pr-4">artisan</span> collections
              </h2>
            </div>
            <Link to="/menu" className="font-sans text-[12px] font-bold uppercase tracking-widest border-b-2 border-brand-plum/10 pb-2 hover:border-brand-plum transition-all duration-300">
              View the Full Menu
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              { 
                title: 'Heritage Sourdough', 
                desc: '36-hour slow fermentation using our legacy 2009 starter.',
                img: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?auto=format&fit=crop&q=80&w=800'
              },
              { 
                title: 'The Royal Burger', 
                desc: 'Signature wagyu blend on hand-crafted activated charcoal brioche.',
                img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
              },
              { 
                title: 'Viennoiserie', 
                desc: 'Laminated with premium butter, creating the perfect honeycomb crumb.',
                img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800'
              }
            ].map((item, id) => (
              <motion.div 
                key={id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: id * 0.2, duration: 0.8 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-sm mb-8">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-plum mb-3 uppercase tracking-tight">{item.title}</h3>
                <p className="text-on-surface-variant/70 text-sm leading-relaxed max-w-[280px]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Atelier Content */}
      <section className="bg-brand-cream py-[80px] md:py-[120px] px-4 md:px-[64px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-[24px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-4 flex flex-col justify-center"
          >
            <h2 className="font-serif text-[36px] md:text-[48px] font-bold text-brand-plum uppercase leading-tight mb-8">
              {t('home.atelier.title')}
            </h2>
            <div className="space-y-4">
              <span className="font-sans text-[12px] font-bold text-brand-plum/60 uppercase tracking-widest">
                ROYAL OVEN
              </span>
              <p className="text-on-surface-variant text-[16px] md:text-[18px] leading-relaxed max-w-[320px]">
                {t('home.atelier.desc')}
              </p>
            </div>
            
            <motion.a 
              href="https://www.instagram.com/royalovenbakery_tz/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 10 }}
              className="mt-8 md:mt-12 flex items-center gap-4 font-sans text-[12px] font-bold uppercase tracking-widest text-brand-plum inline-flex"
            >
              {t('home.hero.cta')} <ArrowRight size={18} />
            </motion.a>
          </motion.div>

          {/* Image grid */}
          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000" 
                alt="Bread scoring"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
              />
            </motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="aspect-[4/5] mt-12 md:mt-24 rounded-xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000" 
                alt="Gourmet pastries"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
