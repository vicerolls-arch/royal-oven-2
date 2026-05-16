import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Reservations() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    date: '',
    time: '18:00',
    guests: '2',
    occasion: 'General Reservation',
    requests: '',
    name: '',
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const message = `*Royal Oven Reservation Request*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Date:* ${formData.date}%0A` +
      `*Time:* ${formData.time}%0A` +
      `*Guests:* ${formData.guests}%0A` +
      `*Occasion:* ${formData.occasion}%0A` +
      `*Special Requests:* ${formData.requests || 'None'}`;
    
    const whatsappNumber = '255615738968';
    const waUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    // Open WhatsApp in a new tab to keep the user on the site
    window.open(waUrl, '_blank');
    
    // Show success state on the current page
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-brand-cream min-h-screen flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[40px] shadow-2xl text-center max-w-md space-y-6 border border-brand-plum/5"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="text-green-500" size={40} />
          </div>
          <h2 className="font-serif text-[32px] font-bold text-brand-plum uppercase">{t('reservations.success')}</h2>
          <p className="text-on-surface-variant font-sans text-sm leading-relaxed">
            {t('reservations.successDesc')}
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-brand-plum text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-[12px]"
          >
            Make Another Request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Background doughnut decor */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover grayscale scale-125"
          alt="Bakery background"
        />
      </div>

      <main className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-[64px] pt-40 pb-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Reservation Intro */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-8">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="font-sans text-[12px] font-bold text-brand-accent tracking-[0.3em] uppercase mb-4 block">Secure Your Seat</span>
              <h1 className="font-script text-[80px] md:text-[140px] text-brand-plum leading-[0.8] mb-8">
                {t('reservations.title')}
              </h1>
              <p className="font-serif text-[24px] text-brand-plum/80 leading-tight">
                {t('reservations.subtitle')}
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-brand-plum text-[36px] md:text-[64px] leading-tight font-script opacity-70 rotate-[-5deg] md:rotate-[-5deg] origin-left"
            >
              The Alchemists <br /> of Dough
            </motion.div>
          </div>

          {/* Reservation Form */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="lg:col-span-8 bg-white/40 backdrop-blur-xl p-8 md:p-12 rounded-[40px] border border-brand-plum/10 shadow-2xl"
          >
            <form className="space-y-12" onSubmit={handleSubmit}>
               {/* Contact Basics */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-b border-brand-plum/5 pb-10">
                  <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                    <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl" 
                    />
                  </div>
                  <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                    <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      placeholder="+255..."
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl" 
                    />
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                    <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Select Date</label>
                    <input 
                      type="date" 
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl" 
                    />
                  </div>
                  <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                    <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Preferred Time</label>
                    <select 
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl appearance-none"
                    >
                      <option>08:00</option>
                      <option>10:00</option>
                      <option>12:00</option>
                      <option>14:00</option>
                      <option>16:00</option>
                      <option>18:00</option>
                      <option>19:30</option>
                      <option>21:00</option>
                    </select>
                  </div>
                  <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                    <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Number of Guests</label>
                    <input 
                      type="number" 
                      name="guests"
                      required
                      min="1"
                      value={formData.guests}
                      onChange={handleInputChange}
                      placeholder="2" 
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl" 
                    />
                  </div>
                  <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                    <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Occasion</label>
                    <select 
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl appearance-none"
                    >
                      <option>General Reservation</option>
                      <option>Anniversary</option>
                      <option>Birthday</option>
                      <option>Business Meeting</option>
                    </select>
                  </div>
               </div>

               <div className="space-y-2 border-b border-brand-plum/10 pb-2 group focus-within:border-brand-plum transition-colors">
                 <label className="font-sans text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Special Requests & Allergies</label>
                 <textarea 
                  name="requests"
                  value={formData.requests}
                  onChange={handleInputChange}
                  placeholder="Tell us how we can make your visit extraordinary..." 
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-xl resize-none" 
                  rows={3} 
                 />
               </div>

               <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-4">
                  <div className="flex items-center gap-3 text-brand-accent/60">
                    <ShieldCheck size={20} />
                    <span className="font-sans text-[10px] font-bold tracking-widest uppercase">Verified Connection</span>
                  </div>
                  <button 
                    type="submit"
                    className="w-full md:w-auto bg-brand-plum text-white px-12 py-5 rounded-2xl font-sans text-[14px] font-bold tracking-widest hover:bg-brand-plum-deep transition-all shadow-xl shadow-brand-plum/20 uppercase"
                  >
                    Confirm Reservation
                  </button>
               </div>
            </form>
          </motion.div>
        </div>

        {/* Closing phrase */}
        <div className="mt-[120px] text-center space-y-6">
           <div className="h-[1px] w-24 bg-brand-plum/10 mx-auto" />
           <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-[32px] md:text-[64px] text-brand-plum max-w-[800px] mx-auto leading-tight italic px-4"
           >
             "May your journey be as sweet as our dough"
           </motion.h2>
           <p className="font-sans text-[12px] font-bold tracking-[0.5em] text-on-surface-variant uppercase">Until we meet at the hearth</p>
        </div>
      </main>
    </div>
  );
}
