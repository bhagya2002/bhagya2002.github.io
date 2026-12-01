import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Work from './pages/Work.jsx';
import Contact from './pages/Contact.jsx';
import Resume from './pages/Resume.jsx';
import NotFound from './pages/NotFound.jsx';

const titles = {
  '/': 'Bhagya Patel — Software Engineer',
  '/work': 'Work — Bhagya Patel',
  '/about': 'About — Bhagya Patel',
  '/contact': 'Contact — Bhagya Patel',
  '/resume': 'Resume — Bhagya Patel',
};

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[pathname] ?? 'Not found — Bhagya Patel';
  }, [pathname]);

  const isContact = pathname === '/contact';

  return (
    <>
      <main key={`main:${pathname}`} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isContact && <Footer key={`footer:${pathname}`} withMark={pathname === '/'} />}
      <Header />
    </>
  );
}
