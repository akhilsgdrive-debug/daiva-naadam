import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { CatalogProvider } from './contexts/CatalogContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthPage } from './pages/AuthPage';
import { DetailPage } from './pages/DetailPage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, LegalPage } from './pages/InfoPages';
import { ListingPage } from './pages/ListingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SearchPage } from './pages/SearchPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';

export default function App(){return <BrowserRouter basename={import.meta.env.BASE_URL}><ThemeProvider><LanguageProvider><AuthProvider><CatalogProvider><Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path="deities" element={<ListingPage type="deity"/>}/><Route path="deities/:slug" element={<DetailPage type="deity"/>}/><Route path="stotrams" element={<ListingPage type="stotram"/>}/><Route path="stotrams/:slug" element={<DetailPage type="stotram"/>}/><Route path="mantras" element={<ListingPage type="mantra"/>}/><Route path="mantras/:slug" element={<DetailPage type="mantra"/>}/><Route path="songs" element={<ListingPage type="song"/>}/><Route path="songs/:slug" element={<DetailPage type="song"/>}/><Route path="temples" element={<ListingPage type="temple"/>}/><Route path="temples/:slug" element={<DetailPage type="temple"/>}/><Route path="festivals" element={<ListingPage type="festival"/>}/><Route path="festivals/:slug" element={<DetailPage type="festival"/>}/><Route path="spiritual" element={<ListingPage type="article"/>}/><Route path="spiritual/:slug" element={<DetailPage type="article"/>}/><Route path="search" element={<SearchPage/>}/><Route path="auth" element={<AuthPage/>}/><Route path="profile" element={<ProfilePage/>}/><Route path="admin" element={<AdminPage/>}/><Route path="about" element={<AboutPage/>}/><Route path="contact" element={<ContactPage/>}/><Route path="privacy" element={<LegalPage kind="privacy"/>}/><Route path="terms" element={<LegalPage kind="terms"/>}/><Route path="not-found" element={<NotFoundPage/>}/><Route path="*" element={<NotFoundPage/>}/></Route></Routes></CatalogProvider></AuthProvider></LanguageProvider></ThemeProvider></BrowserRouter>}
