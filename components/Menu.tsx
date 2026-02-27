'use client';

import { useApp } from '@/app/providers';
import { Play, User, History, BookOpen, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export function Menu() {
  const { currentView, setCurrentView, setUser } = useApp();

  const menuItems = [
    { id: 'play' as const, icon: Play, label: 'Играть' },
    { id: 'profile' as const, icon: User, label: 'Профиль' },
    { id: 'history' as const, icon: History, label: 'История' },
    { id: 'rules' as const, icon: BookOpen, label: 'Правила' },
  ];

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sessionId');
      setUser(null);
      window.location.reload();
    }
  };

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg"
    >
      <div className="container mx-auto px-4 py-3 max-w-4xl">
        <div className="flex justify-around items-center">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                  isActive
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={24} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={handleLogout}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={24} />
            <span className="text-xs font-medium">Выйти</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

