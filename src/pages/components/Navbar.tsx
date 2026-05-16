import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NAV_LINKS = [
    { name: t('nav.menu'), path: '/menu' },
    { name: t('nav.heritage'), path: '/story' },
    { name: t('nav.reservations'), path: '/reservations' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'bg-brand-cream shadow-md py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-[64px] flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl md:text-3xl font-bold text-brand-plum tracking-tight flex-shrink-0">
          ROYAL OVEN
        </Link>
        
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 relative group
                ${location.pathname === link.path ? 'text-brand-plum' : 'text-on-surface-variant hover:text-brand-plum'}
              `}
            >
              {link.name}
              <div className={`absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-plum/40 transition-transform origin-left duration-300 ${
                location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <Link 
            to="/order"
            className="hidden sm:block font-sans text-[11px] font-bold uppercase tracking-[0.2em] bg-brand-plum text-white px-8 py-3 rounded-none hover:bg-brand-plum-deep transition-all duration-300 active:scale-95 shadow-lg shadow-brand-plum/10"
          >
            {t('nav.orderNow')}
          </Link>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-brand-plum hover:bg-brand-plum/5 rounded-full transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-brand-cream flex flex-col p-12 md:hidden"
          >
            <div className="flex justify-between items-center mb-24">
               <span className="font-serif text-2xl font-bold text-brand-plum">ROYAL OVEN</span>
               <button onClick={() => setIsOpen(false)} className="text-brand-plum p-2">
                 <X size={32} />
               </button>
            </div>
            
            <div className="flex flex-col gap-10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-[42px] font-bold uppercase tracking-tight
                    ${location.pathname === link.path ? 'text-brand-plum' : 'text-brand-plum/30'}
                  `}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="mt-12 pt-12 border-t border-brand-plum/10">
                <Link 
                  to="/order"
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-[32px] font-bold italic text-brand-plum flex items-center gap-4 group"
                >
                  {t('nav.orderNow')} <ArrowRight size={32} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
