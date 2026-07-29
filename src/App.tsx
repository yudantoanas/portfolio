import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeToggle } from './components/ThemeToggle';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { FeaturedArticles } from './components/FeaturedArticles';
import { Footer } from './components/Footer';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';

function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <FeaturedArticles />
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/:slug" element={<ArticleDetailPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
