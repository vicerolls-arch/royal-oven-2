import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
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
  useEffect(() => {
    // Testing the linked bakery engine (backend)
    fetch('/api/health')
      .then(res => res.json())
      .then(data => console.log('Bakery Engine:', data.message))
      .catch(err => console.error('Bakery Engine Link Error:', err));
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/story" element={<Story />} />
          <Route path="/locations/dar-es-salaam" element={<DarEsSalaamGallery />} />
          <Route path="/locations/mwanza" element={<MwanzaGallery />} />
          <Route path="/locations/dodoma" element={<DodomaGallery />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<OrderNow />} />
          {/* Catch-all route to redirect back home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
