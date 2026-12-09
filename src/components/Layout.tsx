import { Outlet } from 'react-router-dom';
import Assistant from './Assistant';
import Footer from './Footer';
import Header from './Header';
import { ScrollToTop } from './ScrollToTop';

export function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
      <Assistant />
    </>
  );
}
