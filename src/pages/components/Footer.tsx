import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function Footer() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const currentLanguage = i18n.language ? i18n.language.split('-')[0] : 'en';

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'sw', name: 'Kiswahili' },
    { code: 'zh', name: '中文' },
    { code: 'hi', name: 'हिन्दी' }
  ];

  return (
    <footer className="bg-brand-cream py-[120px] pb-12 border-t border-brand-plum/5">
      <div className="max-w-[1400px] mx-auto px-4 md:px-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24">
          <div className="md:col-span-2 space-y-8">
            <div className="font-serif text-3xl font-bold text-brand-plum">ROYAL OVEN</div>
            <p className="text-on-surface-variant max-w-sm font-sans text-sm opacity-70 leading-relaxed">
              Experience the intersection of traditional Tanzanian baking and contemporary luxury. Fine-dining sourdough, gourmet burgers, and artisanal pastries since 2009.
            </p>

            {/* Language Selector */}
            <div className="pt-8 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-brand-plum/40">
                <Globe size={14} className="opacity-50" />
                {t('common.language')}
              </div>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`font-sans text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-300 ${
                      currentLanguage === lang.code
                        ? 'bg-brand-plum text-white border-brand-plum'
                        : 'text-brand-plum/60 border-brand-plum/10 hover:border-brand-plum/40 hover:text-brand-plum'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-brand-plum/40">{t('footer.explore')}</h4>
            <ul className="space-y-3 font-sans text-sm font-medium text-brand-plum">
              <li><Link to="/menu" className="hover:text-brand-accent transition-colors">The Menu</Link></li>
              <li><Link to="/story" className="hover:text-brand-accent transition-colors">Our Heritage</Link></li>
              <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Atelier Locations</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-brand-plum/40">{t('footer.social')}</h4>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/royalovenbakery_tz/" target="_blank" rel="noopener noreferrer" className="font-sans text-xs font-bold border-b border-brand-plum/20 pb-1">INSTAGRAM</a>
              <Link to="#" className="font-sans text-xs font-bold border-b border-brand-plum/20 pb-1">FACEBOOK</Link>
            </div>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-brand-plum/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono tracking-widest text-on-surface-variant opacity-40 uppercase">
          <span>{t('footer.rights')}</span>
          <span>© {new Date().getFullYear()} ROYAL OVEN FOODS GROUP</span>
        </div>
      </div>
    </footer>
  );
}
