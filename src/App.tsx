import { useState, useEffect, useCallback } from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Tournaments from './pages/Tournaments';
import Gallery from './pages/Gallery';
import Shop from './pages/Shop';
import Contact from './pages/Contact';

type Page = '/' | '/about' | '/tournaments' | '/gallery' | '/shop' | '/contact';

function getPageFromHash(): Page {
  const hash = window.location.hash.replace('#', '') || '/';
  return hash as Page;
}

const pages: Record<Page, React.FC> = {
  '/': Home,
  '/about': About,
  '/tournaments': Tournaments,
  '/gallery': Gallery,
  '/shop': Shop,
  '/contact': Contact,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(getPageFromHash);

  const handleHashChange = useCallback(() => {
    setCurrentPage(getPageFromHash());
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [handleHashChange]);

  // Set initial hash if empty
  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '/';
    }
  }, []);

  const PageComponent = pages[currentPage] || Home;

  return (
    <Layout>
      <PageComponent />
    </Layout>
  );
}
