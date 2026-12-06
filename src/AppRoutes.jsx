import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';

const Category = lazy(() => import('./pages/Category.jsx'));
const Product = lazy(() => import('./pages/Product.jsx'));
const Rental = lazy(() => import('./pages/Rental.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Articles = lazy(() => import('./pages/Articles.jsx'));
const ArticleSingle = lazy(() => import('./pages/ArticleSingle.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const Privacy = lazy(() => import('./pages/Privacy.jsx'));
const Accessibility = lazy(() => import('./pages/Accessibility.jsx'));

function PageLoader() {
  return (
    <div style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="mono" style={{ opacity: 0.6 }}>טוען עמוד...</div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Home />} />
            <Route path="category" element={<Category />} />
            <Route path="product" element={<Product />} />
            <Route path="product/:id" element={<Product />} />
            <Route path="rental" element={<Rental />} />
            <Route path="projects" element={<Projects />} />
            <Route path="about" element={<About />} />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/:id" element={<ArticleSingle />} />
            <Route path="article/:id" element={<ArticleSingle />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="accessibility" element={<Accessibility />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
