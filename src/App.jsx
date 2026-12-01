import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Work from './pages/Work.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './pages/Contact.jsx';
import Resume from './pages/Resume.jsx';
import NotFound from './pages/NotFound.jsx';

const titles = {
  '/': 'Bhagya Patel — Software Engineer',
  '/about': 'About — Bhagya Patel',
  '/work': 'Work — Bhagya Patel',
  '/projects': 'Projects — Bhagya Patel',
  '/resume': 'Résumé — Bhagya Patel',
  '/contact': 'Contact — Bhagya Patel',
};

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[pathname] ?? 'Not found — Bhagya Patel';
  }, [pathname]);

  return (
    <>
      <Header />
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
