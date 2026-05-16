import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Story() {
  const { t } = useTranslation();

  const REVIEWS = [
    {
      rating: 5,
      text: "The best pizza in mwanza and I stayed in the top hotels here and tried a lot of different restaurants. The pizza arrived after 20 minutes they have really a nice oven to make pizza. There is also a lot of cakes. Price was also very low.",
    },
    {
      rating: 5,
      text: "A Great Place for Coffee and Cake I've visited Royal Oven Cafe a couple of times now, and it's consistently been a good experience. I usually order two Americano coffees and a cake - both are good!",
    },
    {
      rating: 4,
      text: "Nice place to grab a quick bite. Even on the go. They have a large selection of menu items for breakfast. From samosas, kachoris, sausages and they even have a breakfast buffet option.",
    }
  ];

  const BRANCHES = [
    { name: 'Dar es Salaam', desc: 'The Metropolitan Heart', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000', path: '/locations/dar-es-salaam' },
    { name: 'Mwanza', desc: 'Post St. opposite New Mwanza Hotel', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000', label: 'FLAGSHIP', path: '/locations/mwanza' },
    { name: 'Dodoma', desc: 'The Capital Presence', img: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=1000', path: '/locations/dodoma' },
    { name: 'Mbeya', desc: 'Southern Highland Charm', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000' }
  ];

  return (
    <div className="bg-brand-cream">
      {/* Story Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-brand-plum/30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Artisanal oven"
        />
        <motion.h1 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative z-20 font-serif text-[50px] sm:text-[80px] md:text-[120px] text-white leading-none drop-shadow-2xl font-bold uppercase text-center px-4"
        >
          {t('story.title')}
        </motion.h1>
      </section>

      {/* Narrative Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-[64px] py-[80px] md:py-[120px] grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="space-y-6">
          <span className="font-sans text-[12px] font-bold text-brand-accent tracking-[0.3em] uppercase">{t('story.subtitle')}</span>
          <h2 className="font-serif text-[36px] md:text-[48px] font-bold text-brand-plum uppercase leading-tight">
            Where Precision <br /> Meets Passion
          </h2>
          <p className="text-[16px] md:text-[18px] text-on-surface-variant leading-relaxed font-sans max-w-lg">
            Royal Oven is more than a bakery; it is a dedicated atelier where the art of traditional baking is elevated to a fine dining experience. Every loaf, every pastry, and every pizza is a testament to our commitment to heritage and modern culinary excellence.
          </p>
        </div>
        <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative group">
           <img 
            src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="Baker Scoring"
          />
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-white py-[80px] md:py-[120px] border-y border-brand-plum/5">
        <div className="max-w-[1280px] mx-auto px-4 md:px-[64px]">
          <div className="text-center mb-16 px-4">
             <h2 className="font-serif text-[36px] md:text-[64px] text-brand-plum mb-4 leading-none uppercase font-bold text-center">Guest Experiences</h2>
             <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-8">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-3xl font-bold">4.1</span>
                  <div className="flex text-brand-accent">
                    {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < 4 ? 'currentColor' : 'none'} />)}
                  </div>
                </div>
                <span className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant">BASED ON 1,200+ REVIEWS</span>
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-cream p-8 rounded-xl border border-brand-plum/5 hover:shadow-xl transition-shadow"
              >
                <div className="flex text-brand-accent mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-[16px] italic leading-relaxed text-on-surface-variant">"{review.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-[120px] px-4 md:px-[64px]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-[48px] md:text-[64px] text-brand-plum leading-none uppercase font-bold">Our Branches</h2>
            <p className="font-sans text-[12px] font-bold tracking-[0.5em] text-on-surface-variant mt-2 uppercase">Nationwide Excellence</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {BRANCHES.map((branch, idx) => {
              const CardContent = (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cursor-pointer h-full"
                >
                  <div className="aspect-square rounded-xl overflow-hidden mb-6 relative">
                    {branch.label && (
                      <span className="absolute top-4 right-4 z-10 bg-brand-plum text-white text-[10px] font-bold px-3 py-1 rounded-full">{branch.label}</span>
                    )}
                    <img 
                      src={branch.img} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      alt={branch.name}
                    />
                    <div className="absolute inset-0 bg-brand-plum/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-sans text-[12px] font-bold tracking-widest border border-white px-6 py-2 rounded-full uppercase">
                        {branch.path ? 'Explore Ateliers' : 'Visit Store'}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-serif text-[24px] font-bold text-brand-plum mb-1">{branch.name}</h3>
                  <p className="text-on-surface-variant text-[14px]">{branch.desc}</p>
                </motion.div>
              );

              return branch.path ? (
                <Link key={idx} to={branch.path}>
                  {CardContent}
                </Link>
              ) : (
                <div key={idx}>
                  {CardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
