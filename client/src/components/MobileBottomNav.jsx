import { NavLink } from 'react-router-dom';
import { FolderKanban, Home, LayoutDashboard, MapPin, MessageSquareHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MobileBottomNav() {
  const { t } = useLanguage();

  const items = [
    { to: '/', label: t.mobileNav.home, icon: Home, end: true },
    { to: '/projects', label: t.mobileNav.projects, icon: FolderKanban },
    { to: '/about', label: t.mobileNav.map, icon: MapPin },
    { to: '/dashboard', label: t.mobileNav.dashboard, icon: LayoutDashboard },
    { to: '/complaints', label: t.mobileNav.feedback, icon: MessageSquareHeart },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      {items.map((item) => {
        const IconComp = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `mobile-bottom-item ${isActive ? 'active' : ''}`}
          >
            <IconComp size={19} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
