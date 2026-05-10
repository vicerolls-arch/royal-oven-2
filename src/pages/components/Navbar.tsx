import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const NAV_LINKS = [
    { name: t('nav.menu'), path: '/menu' },
    { name: t('nav.atelier'), path: '/' },
    { name: t('nav.heritage'), path: '/story' },
    { name: t('nav.reservations'), path: '/reservations' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between max-w-[1280px] mx-auto bg-brand-cream/80 backdrop-blur-md rounded-full mt-4 mx-4 md:mx-[64px] px-[16px] md:px-[24px] h-16 shadow-sm border border-brand-plum/5"
      >
        <Link to="/" className="font-serif text-xl md:text-2xl font-bold text-brand-plum tracking-tight flex-shrink-0">
          ROYAL OVEN
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-[12px] font-bold uppercase tracking-widest transition-colors duration-300 relative group
                ${location.pathname === link.path ? 'text-brand-plum' : 'text-on-surface-variant hover:text-brand-plum'}
              `}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-plum/40" 
                />
              )}
              <div className="absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-plum/40 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link 
            to="/order"
            className="font-sans text-[10px] md:text-[12px] font-bold uppercase tracking-widest bg-brand-plum text-white px-4 md:px-6 py-2 rounded-full hover:bg-brand-plum-deep transition-all duration-300 active:scale-95 shadow-lg shadow-brand-plum/20"
          >
            {t('nav.orderNow')}
          </Link>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-brand-plum hover:bg-brand-plum/5 rounded-full transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-cream/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 md:hidden"
          >
            <div className="flex flex-col items-center gap-8 text-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-[32px] font-bold uppercase tracking-tight
                    ${location.pathname === link.path ? 'text-brand-plum' : 'text-brand-plum/40 hover:text-brand-plum'}
                  `}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="mt-8 pt-8 border-t border-brand-plum/10 w-full">
                <Link 
                  to="/order"
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-[24px] font-bold italic text-brand-plum flex items-center justify-center gap-4 group"
                >
                  {t('nav.orderNow')} <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
