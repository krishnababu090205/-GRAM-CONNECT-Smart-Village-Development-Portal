import { HashRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutVillagePage from './pages/AboutVillagePage';
import DigitalVillagePage from './pages/DigitalVillagePage';
import DevelopmentProjectsPage from './pages/DevelopmentProjectsPage';
import ProjectTrackingPage from './pages/ProjectTrackingPage';
import YouthDevelopmentPage from './pages/YouthDevelopmentPage';
import GovernmentSchemesPage from './pages/GovernmentSchemesPage';
import PublicComplaintsPage from './pages/PublicComplaintsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutVillagePage />} />
              <Route path="/digital-village" element={<DigitalVillagePage />} />
              <Route path="/projects" element={<DevelopmentProjectsPage />} />
              <Route path="/tracking" element={<ProjectTrackingPage />} />
              <Route path="/youth" element={<YouthDevelopmentPage />} />
              <Route path="/schemes" element={<GovernmentSchemesPage />} />
              <Route path="/complaints" element={<PublicComplaintsPage />} />
              <Route path="/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
}
