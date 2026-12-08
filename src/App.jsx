import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Opening from './components/Opening';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

const pageTitles = {
  '/': 'Troi Furniture | Mobilje me porosi në Ferizaj',
  '/gallery': 'Projektet e mobiljeve | Troi Furniture',
  '/contact': 'Kontakti dhe ofertat | Troi Furniture',
};

function PageLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = pageTitles[pathname] ?? pageTitles['/'];
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">Kalo te përmbajtja</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Opening />
      <PageLayout />
    </BrowserRouter>
  );
}
