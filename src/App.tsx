import { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

/**
 * Spec 010: the research story IS the homepage (like ai-2027 opening on
 * the scenario). Four menu destinations + the appendix pages.
 *
 * Legacy URLs are REDIRECTED, not 404'd — "cool URIs don't change."
 */
const Research = lazy(() => import('./pages/Research'));
const About = lazy(() => import('./pages/About'));
const Publications = lazy(() => import('./pages/Publications'));
const Teaching = lazy(() => import('./pages/Teaching'));
const Engineering = lazy(() => import('./pages/Engineering'));
const Software = lazy(() => import('./pages/Software'));
const Ventures = lazy(() => import('./pages/Ventures'));
const Uqcalibrate = lazy(() => import('./pages/Uqcalibrate'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Research />} />
          <Route path="/about" element={<About />} />
          <Route path="/engineering" element={<Engineering />} />
          <Route path="/software" element={<Software />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/teaching" element={<Teaching />} />
          {/* talks merged into /teaching (owner request, 30 Nov) */}
          <Route path="/talks" element={<Navigate to="/teaching" replace />} />
          <Route path="/ventures" element={<Ventures />} />
          {/* Spec 012 (trimmed 2 Dec: writing + experiments removed) */}
          <Route path="/uqcalibrate" element={<Uqcalibrate />} />
          {/* Legacy routes from earlier specs */}
          <Route path="/research" element={<Navigate to="/" replace />} />
          <Route path="/projects" element={<Navigate to="/software" replace />} />
          <Route path="/experience" element={<Navigate to="/engineering" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
