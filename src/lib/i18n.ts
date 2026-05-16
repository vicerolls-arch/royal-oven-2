import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        menu: 'Menu',
        atelier: 'Atelier',
        heritage: 'Heritage',
        reservations: 'Reservations',
        contact: 'Contact',
        orderNow: 'Order Now'
      },
      home: {
        hero: {
          title: 'ROYAL OVEN FOODS',
          tagline: 'Quality Meets Passion',
          subtitle: 'Where high-end atelier precision meets the ancient heat of the stone hearth. We craft ephemeral experiences through the permanence of sourdough tradition.',
          cta: 'EXPLORE THE CRAFT'
        },
        atelier: {
          title: 'THE ATELIER',
          desc: 'Get to enjoy with us on a single table with laughs and small talks it will be perfect to experience our precious meals with beautiful smiles from friends and family'
        }
      },
      footer: {
        explore: 'Explore',
        social: 'Social',
        rights: 'Tanzania\'s Premiere Baking Atelier'
      },
      menu: {
        title: 'THE MENU',
        subtitle: 'Artisanal Selection',
        cta: 'Order on WhatsApp'
      },
      story: {
        title: 'OUR HERITAGE',
        subtitle: 'A Legacy of Excellence'
      },
      reservations: {
        title: 'RESERVATIONS',
        subtitle: 'Book Your Table',
        success: 'Request Sent',
        successDesc: 'Your reservation details have been sent to our desk via WhatsApp. We will confirm with you shortly.'
      },
      common: {
        language: 'Language',
        back: 'Back'
      }
    }
  },
  sw: {
    translation: {
      nav: {
        menu: 'Menyu',
        atelier: 'Ghalani',
        heritage: 'Urithi',
        reservations: 'Uhifadhi',
        contact: 'Wasiliana',
        orderNow: 'Agiza Sasa'
      },
      home: {
        hero: {
          title: 'CHAKULA CHA ROYAL OVEN',
          tagline: 'Ubora Unakutana na Mapenzi',
          subtitle: 'Ambapo usahihi wa ghalani wa kiwango cha juu unakutana na joto la kale la tanuru la mawe. Tunatengeneza uzoefu wa muda mfupi kupitia uimara wa utamaduni wa sourdough.',
          cta: 'GUNDUA SANAA'
        },
        atelier: {
          title: 'GHALANI',
          desc: 'Kuja kufurahia nasi kwenye meza moja kwa kicheko na mazungumzo madogo, itakuwa vizuri sana kupata milo yetu ya thamani kwa tabasamu nzuri kutoka kwa marafiki na familia'
        }
      },
      footer: {
        explore: 'Gundua',
        social: 'Kijamii',
        rights: 'Atelier Bora ya Kuoka Tanzania'
      },
      menu: {
        title: 'MENYU',
        subtitle: 'Uteuzi wa Kisanii',
        cta: 'Agiza kupitia WhatsApp'
      },
      story: {
        title: 'URITHI WETU',
        subtitle: 'Urithi wa Ubora'
      },
      reservations: {
        title: 'UHIFADHI',
        subtitle: 'Weka Meza Yako',
        success: 'Ombi Limetumwa',
        successDesc: 'Maelezo yako ya uhifadhi yametumwa kwetu kupitia WhatsApp. Tutakuthibitishia hivi karibuni.'
      },
      common: {
        language: 'Lugha',
        back: 'Rudi'
      }
    }
  },
  zh: {
    translation: {
      nav: {
        menu: '菜单',
        atelier: '工作坊',
        heritage: '传承',
        reservations: '预订',
        contact: '联系我们',
        orderNow: '立即下单'
      },
      home: {
        hero: {
          title: '皇家烘焙美食',
          tagline: '品质遇见激情',
          subtitle: '高端工坊工艺与古老石窑热量的完美融合。我们通过悠久的酸面包传统打造难忘的味觉体验。',
          cta: '探索工艺'
        },
        atelier: {
          title: '烘焙工坊',
          desc: '与我们围坐一桌，在欢笑和细语中享受美食，与亲朋好友共度美好时光。'
        }
      },
      footer: {
        explore: '探索',
        social: '社交媒体',
        rights: '坦桑尼亚首屈一指的烘焙工坊'
      },
      menu: {
        title: '菜单',
        subtitle: '工艺精选',
        cta: '通过 WhatsApp 下单'
      },
      story: {
        title: '我们的传承',
        subtitle: '卓越的遗产'
      },
      reservations: {
        title: '预约',
        subtitle: '预订您的位置',
        success: '请求已发送',
        successDesc: '您的预订详情已通过 WhatsApp 发送至我们的工作台。我们将尽快为您确认。'
      },
      common: {
        language: '语言',
        back: '返回'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        menu: 'मेन्यू',
        atelier: 'एटेलियर',
        heritage: 'विरासत',
        reservations: 'आरक्षण',
        contact: 'संपर्क',
        orderNow: 'अभी ऑर्डर करें'
      },
      home: {
        hero: {
          title: 'रॉयल ओवन फूड्स',
          tagline: 'गुणवत्ता और जुनून का मेल',
          subtitle: 'जहाँ उच्च-स्तरीय एटेलियर की सटीकता पत्थर के प्राचीन चूल्हे की गर्मी से मिलती है। हम सॉरडो परंपरा के माध्यम से अद्वितीय अनुभव तैयार करते हैं।',
          cta: 'शिल्प का अन्वेषण करें'
        },
        atelier: {
          title: 'एटेलियर',
          desc: 'हँसी और छोटी बातों के साथ हमारे साथ एक ही मेज पर आनंद लें, दोस्तों और परिवार की खूबसूरत मुस्कान के साथ हमारे अनमोल भोजन का अनुभव करना परिपूर्ण होगा'
        }
      },
      footer: {
        explore: 'अन्वेषण करें',
        social: 'सोशल',
        rights: 'तंजानिया का प्रमुख बेकिंग एटेलियर'
      },
      menu: {
        title: 'मेन्यू',
        subtitle: 'कलात्मक चयन',
        cta: 'WhatsApp पर ऑर्डर करें'
      },
      story: {
        title: 'हमारी विरासत',
        subtitle: 'उत्कृष्टता की विरासत'
      },
      reservations: {
        title: 'आरक्षण',
        subtitle: 'अपनी मेज बुक करें',
        success: 'अनुरोध भेजा गया',
        successDesc: 'आपके आरक्षण का विवरण WhatsApp के माध्यम से हमारे डेस्क को भेज दिया गया है। हम जल्द ही आपसे इसकी पुष्टि करेंगे।'
      },
      common: {
        language: 'भाषा',
        back: 'पीछे'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },
    react: {
      useSuspense: false
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
