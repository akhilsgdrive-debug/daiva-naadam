import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './layouts/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import DetailPage from './pages/DetailPage';
import SearchPage from './pages/SearchPage';
import AuthPage from './pages/AuthPage';
import ProtectedRoute from './components/ProtectedRoute';
import StaticPage from './pages/StaticPage';
import NotFoundPage from './pages/NotFoundPage';

const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

function ScrollAndTitle() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollAndTitle />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="deities" element={<CatalogPage type="deity" />} />
          <Route path="stotrams" element={<CatalogPage type="stotram" />} />
          <Route path="mantras" element={<CatalogPage type="mantra" />} />
          <Route path="songs" element={<CatalogPage type="song" />} />
          <Route path="temples" element={<CatalogPage type="temple" />} />
          <Route path="festivals" element={<CatalogPage type="festival" />} />
          <Route path="spiritual" element={<CatalogPage type="article" />} />
          <Route path="content/:slug" element={<DetailPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="auth" element={<AuthPage />} />
          <Route path="profile" element={<ProtectedRoute><Suspense fallback={<PageLoader />}><ProfilePage /></Suspense></ProtectedRoute>} />
          <Route path="admin" element={<ProtectedRoute admin><Suspense fallback={<PageLoader />}><AdminPage /></Suspense></ProtectedRoute>} />
          <Route path="about" element={<StaticPage page="about" />} />
          <Route path="contact" element={<StaticPage page="contact" />} />
          <Route path="privacy" element={<StaticPage page="privacy" />} />
          <Route path="terms" element={<StaticPage page="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

function PageLoader() {
  return <main className="page-shell"><div className="skeleton h-96" aria-label="Loading" /></main>;
}
