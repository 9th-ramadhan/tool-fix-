import { User, Home, Calendar } from 'lucide-react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { useUser } from '../contexts/UserContext';

interface SidebarProps {
  currentPage: 'dashboard' | 'calendar' | 'profile';
  onNavigate: (page: 'dashboard' | 'calendar' | 'profile') => void;
}

export function Sidebar({
  currentPage,
  onNavigate,
}: SidebarProps) {
  const { user } = useUser();

  return (
    <div className="w-20 bg-[var(--tomo-sidebar)] dark:bg-[var(--tomo-card)] min-h-screen h-full flex flex-col items-center py-6 gap-6 smooth-transition border-r border-[var(--tomo-gray-light)] dark:border-[var(--tomo-gray-bg)]">
      {/* Profile Photo */}
      <button
        onClick={() => onNavigate('profile')}
        className={`w-12 h-12 rounded-full overflow-hidden transition-all hover:scale-110 hover-lift relative group ${
          currentPage === 'profile' ? 'ring-4 ring-[#0EA5E9] ring-offset-2' : ''
        }`}
      >
        {user?.profile_photo ? (
          <img 
            src={user.profile_photo} 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center">
            <span className="text-2xl">👤</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all" />
      </button>
      
      {/* Home Button */}
      <button
        onClick={() => onNavigate('dashboard')}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all hover-lift relative group ${
          currentPage === 'dashboard' 
            ? 'bg-white dark:bg-[var(--tomo-gray-light)] shadow-lg' 
            : 'hover:bg-white/50 dark:hover:bg-[var(--tomo-gray-light)]/50'
        }`}
      >
        <Home className={`w-6 h-6 transition-colors ${
          currentPage === 'dashboard' 
            ? 'text-[#0EA5E9]' 
            : 'text-[#6B7280] dark:text-[#9CA3AF] group-hover:text-[#0EA5E9]'
        }`} />
        {currentPage === 'dashboard' && (
          <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#0EA5E9] rounded-l-full" />
        )}
      </button>
      
      {/* Calendar Button */}
      <button
        onClick={() => onNavigate('calendar')}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all hover-lift relative group ${
          currentPage === 'calendar' 
            ? 'bg-white dark:bg-[var(--tomo-gray-light)] shadow-lg' 
            : 'hover:bg-white/50 dark:hover:bg-[var(--tomo-gray-light)]/50'
        }`}
      >
        <Calendar className={`w-6 h-6 transition-colors ${
          currentPage === 'calendar' 
            ? 'text-[#9EDA39]' 
            : 'text-[#6B7280] dark:text-[#9CA3AF] group-hover:text-[#9EDA39]'
        }`} />
        {currentPage === 'calendar' && (
          <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#9EDA39] rounded-l-full" />
        )}
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Theme Switcher at Bottom */}
      <div className="mb-4">
        <ThemeSwitcher />
      </div>
    </div>
  );
}