import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Assistant from '../components/Assistant';

export default function Layout() {
  return <div className="min-h-screen overflow-x-hidden"><Header/><main id="main-content"><Outlet/></main><Footer/><Assistant/></div>;
}
