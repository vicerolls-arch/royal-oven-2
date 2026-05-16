import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Plus, Minus, ShoppingBag, MapPin, Phone, User, Home, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Meal {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

const MEALS: Meal[] = [
  // Burgers
  { id: 'b1', name: 'BEEF BURGER WITH CHEDDAR', price: 9000, category: 'BURGER', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop' },
  { id: 'b2', name: 'CHEESE AND BBQ SAUCE', price: 9000, category: 'BURGER', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop' },
  { id: 'b3', name: 'CHICKEN BURGER WITH CHEDDAR', price: 9000, category: 'BURGER', image: 'https://images.unsplash.com/photo-1606755962773-73bb62f0f8a8?q=80&w=800&auto=format&fit=crop' },
  { id: 'b4', name: 'VEGETABLE BURGER', price: 9000, category: 'BURGER', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop' },
  { id: 'b5', name: 'CHEDDAR CHEESE', price: 9000, category: 'BURGER', image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=800&auto=format&fit=crop' },
  
  // Pizza
  { id: 'p1', name: 'BEEF PIZZA', price: 18000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop' },
  { id: 'p2', name: 'CHICKEN HAWAII PIZZA', price: 18000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop' },
  { id: 'p3', name: 'MAYO PIZZA', price: 18000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=800&auto=format&fit=crop' },
  { id: 'p4', name: 'MARGARITA PIZZA', price: 18000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1574129323282-f2837375836a?q=80&w=800&auto=format&fit=crop' },
  { id: 'p5', name: 'ROYAL COMBO PIZZA', price: 18000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=800&auto=format&fit=crop' },
  { id: 'p6', name: 'FAMILY PIZZA', price: 40000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop' },
  { id: 'p7', name: 'VEGETABLE PIZZA', price: 18000, category: 'PIZZA', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=800&auto=format&fit=crop' },
  
  // Sandwich
  { id: 's1', name: 'CHICKEN SANDWICH', price: 9000, category: 'SANDWICH', image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?q=80&w=800&auto=format&fit=crop' },
  { id: 's2', name: 'ROYAL SPECIAL SANDWICH', price: 10000, category: 'SANDWICH', image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=800&auto=format&fit=crop' },
  { id: 's3', name: 'VEGETABLE SANDWICH', price: 9000, category: 'SANDWICH', image: 'https://images.unsplash.com/photo-1621236378699-8597fac6bb4d?q=80&w=800&auto=format&fit=crop' },
  
  // Salad
  { id: 'sl1', name: 'MANGO AVOCADO CHICKEN SALAD', price: 10000, category: 'SALAD', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop' },
  { id: 'sl2', name: 'KACHUMBARI SALAD', price: 4000, category: 'SALAD', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop' },
  { id: 'sl3', name: 'CHICKEN SALAD', price: 9000, category: 'SALAD', image: 'https://images.unsplash.com/photo-1512852939750-1305098529bf?q=80&w=800&auto=format&fit=crop' },
  
  // Smoothies
  { id: 'sm1', name: 'TENDE SMOOTHIE', price: 12000, category: 'SMOOTHIE', image: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?q=80&w=800&auto=format&fit=crop' },
  { id: 'sm2', name: 'MANGO BANANA SMOOTHIE', price: 10000, category: 'SMOOTHIE', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=800&auto=format&fit=crop' },
  { id: 'sm3', name: 'STRAWBERRY BANANA SMOOTHIE', price: 10000, category: 'SMOOTHIE', image: 'https://images.unsplash.com/photo-1526424382096-74a93e105682?q=80&w=800&auto=format&fit=crop' },
  { id: 'sm4', name: 'TROPICAL SMOOTHIE', price: 10000, category: 'SMOOTHIE', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=800&auto=format&fit=crop' },
  { id: 'sm5', name: 'ORANGE BANANA', price: 8000, category: 'SMOOTHIE', image: 'https://images.unsplash.com/photo-1610970881699-44a55744cb4b?q=80&w=800&auto=format&fit=crop' },
];

const BRANCHES = [
  { name: 'Dar Es Salaam - Kawe', phone: '255767335500' },
  { name: 'Dar Es Salaam - Showroom', phone: '255763454555' },
  { name: 'Dar Es Salaam - Azikiwe', phone: '255677077809' },
  { name: 'Mwanza - Posta', phone: '255714627406' },
  { name: 'Mwanza - Rock City', phone: '255714627406' },
  { name: 'Dodoma - Uhindini', phone: '255714627406' },
  { name: 'Dodoma - Capital City', phone: '255714627406' },
];

export default function OrderNow() {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | 'ALL'>('ALL');
  const [orderStep, setOrderStep] = useState<'SELECTION' | 'FORM' | 'SUCCESS'>('SELECTION');
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  
  const [formData, setFormData] = useState({
    quantity: 1,
    name: '',
    phone: '',
    address: '',
    branch: BRANCHES[0].name
  });

  const filteredMeals = selectedCategory === 'ALL' 
    ? MEALS 
    : MEALS.filter(m => m.category === selectedCategory);

  const currentMeal = filteredMeals[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredMeals.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredMeals.length) % filteredMeals.length);
  };

  const handleStartOrder = (meal: Meal) => {
    setSelectedMeal(meal);
    setOrderStep('FORM');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMeal) return;

    const selectedBranch = BRANCHES.find(b => b.name === formData.branch) || BRANCHES[0];
    
    const message = `*Royal Oven New Order*%0A%0A` +
      `*Meal:* ${selectedMeal.name}%0A` +
      `*Category:* ${selectedMeal.category}%0A` +
      `*Quantity:* ${formData.quantity}%0A` +
      `*Total Price:* TZS ${selectedMeal.price * formData.quantity}%0A%0A` +
      `*Customer Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Address:* ${formData.address}%0A` +
      `*Branch:* ${formData.branch}`;
    
    const waUrl = `https://wa.me/${selectedBranch.phone}?text=${message}`;
    window.open(waUrl, '_blank');
    setOrderStep('SUCCESS');
  };

  const categories = ['ALL', ...Array.from(new Set(MEALS.map(m => m.category)))];

  if (orderStep === 'SUCCESS') {
    return (
      <div className="min-h-screen bg-brand-cream flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[40px] shadow-2xl text-center max-w-md space-y-6 border border-brand-plum/5"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="text-green-500" size={40} />
          </div>
          <h2 className="font-serif text-[32px] font-bold text-brand-plum uppercase">Order Placed</h2>
          <p className="text-on-surface-variant font-sans text-sm leading-relaxed">
            Your order details have been sent to our desk via WhatsApp. We will confirm your delivery shortly.
          </p>
          <button 
            onClick={() => { setOrderStep('SELECTION'); setFormData(f => ({ ...f, quantity: 1 })); }}
            className="w-full bg-brand-plum text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-[12px]"
          >
            Order More Delights
          </button>
        </motion.div>
      </div>
    );
  }

  if (orderStep === 'FORM' && selectedMeal) {
    return (
      <div className="min-h-screen bg-brand-cream pt-32 pb-12 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ x: -20, opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }}
            className="space-y-6"
          >
            <button onClick={() => setOrderStep('SELECTION')} className="flex items-center gap-2 text-brand-plum opacity-50 hover:opacity-100 transition-opacity font-bold uppercase tracking-widest text-[10px]">
              <ArrowLeft size={16} /> Back to Menu
            </button>
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl">
              <img src={selectedMeal.image} alt={selectedMeal.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-serif text-[32px] font-bold text-brand-plum">{selectedMeal.name}</h2>
              <p className="text-brand-accent font-mono text-xl">TZS {selectedMeal.price.toLocaleString()}</p>
            </div>
          </motion.div>

          <motion.div 
             initial={{ x: 20, opacity: 0 }} 
             animate={{ x: 0, opacity: 1 }}
             className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] border border-brand-plum/10 shadow-2xl space-y-8"
          >
            <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.3em] text-brand-plum/60 border-b border-brand-plum/10 pb-4">Order Details</h3>
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-brand-plum/5 rounded-2xl">
                <span className="font-sans text-[12px] font-bold uppercase tracking-widest text-brand-plum">Quantity</span>
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => setFormData(f => ({ ...f, quantity: Math.max(1, f.quantity - 1) }))} className="w-8 h-8 rounded-full border border-brand-plum/20 flex items-center justify-center hover:bg-brand-plum hover:text-white transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="font-serif text-xl font-bold">{formData.quantity}</span>
                  <button type="button" onClick={() => setFormData(f => ({ ...f, quantity: f.quantity + 1 }))} className="w-8 h-8 rounded-full border border-brand-plum/20 flex items-center justify-center hover:bg-brand-plum hover:text-white transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="group border-b border-brand-plum/10 pb-2 focus-within:border-brand-plum transition-colors">
                  <label className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-widest text-brand-plum/60"><User size={12} /> Name</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-lg" placeholder="Enter your name" />
                </div>
                <div className="group border-b border-brand-plum/10 pb-2 focus-within:border-brand-plum transition-colors">
                  <label className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-widest text-brand-plum/60"><Phone size={12} /> Phone</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-lg" placeholder="+255..." />
                </div>
                <div className="group border-b border-brand-plum/10 pb-2 focus-within:border-brand-plum transition-colors">
                  <label className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-widest text-brand-plum/60"><Home size={12} /> Address</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-lg" placeholder="Delivery destination" />
                </div>
                <div className="group border-b border-brand-plum/10 pb-2 focus-within:border-brand-plum transition-colors">
                  <label className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-widest text-brand-plum/60"><MapPin size={12} /> Select Branch</label>
                  <select name="branch" value={formData.branch} onChange={handleInputChange} className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-lg appearance-none">
                    {BRANCHES.map(b => <option key={b.name}>{b.name}</option>)}
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-brand-plum text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[14px] shadow-xl shadow-brand-plum/20 hover:bg-brand-plum-deep transition-all">
                Confirm Order & Chat
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream pt-32 pb-24 overflow-hidden relative">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-plum/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-[64px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-[10px] md:text-[12px] font-bold text-brand-accent tracking-[0.4em] uppercase"
            >
              Artisanal Delivery
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-[42px] md:text-[80px] font-bold leading-none text-brand-plum"
            >
              ORDER <br /><span className="italic">NOW</span>
            </motion.h1>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); }}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-sans text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === cat ? 'bg-brand-plum text-white shadow-xl shadow-brand-plum/20' : 'bg-white/60 text-brand-plum hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-[450px] md:h-[600px] flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentMeal.id}
              initial={{ scale: 0.8, opacity: 0, x: 100, rotate: 5 }}
              animate={{ scale: 1, opacity: 1, x: 0, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, x: -100, rotate: -5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[300px] md:max-w-[450px] aspect-[3/4] bg-white rounded-[32px] md:rounded-[40px] shadow-[0_30px_60px_-15px_rgba(31,26,23,0.3)] overflow-hidden group cursor-pointer"
              onClick={() => handleStartOrder(currentMeal)}
            >
              <img src={currentMeal.image} alt={currentMeal.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-plum via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 space-y-2 md:space-y-4">
                <span className="font-mono text-[8px] md:text-[10px] text-brand-accent tracking-[0.3em] font-bold uppercase">{currentMeal.category}</span>
                <h2 className="font-serif text-xl md:text-3xl font-bold text-white uppercase">{currentMeal.name}</h2>
                <div className="flex justify-between items-center pt-2 md:pt-4 border-t border-white/10">
                  <span className="font-mono text-lg md:text-xl text-white">TZS {currentMeal.price.toLocaleString()}</span>
                </div>
              </div>

              {/* Hover overlay - Always visible on small touch screens if not using hover? Hover usually works as one tap */}
              <div className="absolute inset-0 bg-brand-plum/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                <div className="text-center space-y-4 p-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                    <ShoppingBag className="text-brand-plum w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="font-serif text-2xl md:text-3xl text-white font-bold block italic uppercase tracking-widest">Order Now</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-16 md:bottom-24 left-0 right-0 flex justify-center items-center gap-6 md:gap-12 z-20">
            <button 
              onClick={handlePrev}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-brand-plum/10 text-brand-plum flex items-center justify-center hover:bg-brand-plum hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <div className="flex items-center gap-1 md:gap-2">
              {filteredMeals.map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-8 md:w-12 bg-brand-plum' : 'w-2 md:w-4 bg-brand-plum/10'}`} />
              ))}
            </div>
            <button 
              onClick={handleNext}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-brand-plum/10 text-brand-plum flex items-center justify-center hover:bg-brand-plum hover:text-white transition-all duration-300 shadow-xl"
            >
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
