import { motion, AnimatePresence } from 'motion/react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './pages/components/Navbar';
import Footer from './pages/components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Story from './pages/Story';
import DarEsSalaamGallery from './pages/DarEsSalaamGallery';
import MwanzaGallery from './pages/MwanzaGallery';
import DodomaGallery from './pages/DodomaGallery';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import OrderNow from './pages/OrderNow';

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex-grow"
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/story" element={<Story />} />
            <Route path="/locations/dar-es-salaam" element={<DarEsSalaamGallery />} />
            <Route path="/locations/mwanza" element={<MwanzaGallery />} />
            <Route path="/locations/dodoma" element={<DodomaGallery />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/order" element={<OrderNow />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
