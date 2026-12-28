import { useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { Stack } from '@astryxdesign/core/Stack';
import Thanks from './pages/Thanks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Opening from './components/Opening';
import Home from './pages/Home';
import Furniture from './pages/Furniture';
import Process from './pages/Process';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

const pageTitles = {
  '/': 'Troi Furniture | Mobilje me porosi në Ferizaj',
  '/mobiljet': 'Mobiljet sipas masës | Troi Furniture',
  '/procesi': 'Si punojmë | Troi Furniture',
  '/gallery': 'Projektet e mobiljeve | Troi Furniture',
  '/faleminderit': 'Faleminderit | Troi Furniture',
  '/contact': 'Kontakti dhe ofertat | Troi Furniture',
};

function PageLayout() {
  const location = useLocation();
  const { pathname, search } = location;
  const navigationType = useNavigationType();
  const previousLocation = useRef(null);

  useLayoutEffect(() => {
    const { pathname, hash } = location;
    const previous = previousLocation.current;
    previousLocation.current = location;

    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) {
      const smooth = navigationType !== 'POP' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      anchor.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
    } else if (pathname !== previous?.pathname || hash !== previous?.hash) {
      window.scrollTo(0, 0);
    }
  }, [location, navigationType]);

  useEffect(() => {
    document.title = pageTitles[pathname] ?? pageTitles['/'];
  }, [pathname]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('scroll-revealed');
        observer.unobserve(target);
      }
    });

    for (const element of document.querySelectorAll('[data-scroll-reveal]:not(.scroll-revealed)')) {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname, search]);

  return (
    <Stack className="concept">
      <a href="#main" className="skip-link">Kalo te përmbajtja</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mobiljet" element={<Furniture />} />
          <Route path="/mobiljet/:slug" element={<Furniture />} />
          <Route path="/faleminderit" element={<Thanks />} />
          <Route path="/procesi" element={<Process />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </Stack>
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
