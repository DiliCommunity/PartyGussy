'use client';

import { useApp } from './providers';
import { Menu } from '@/components/Menu';
import { PlayView } from '@/components/PlayView';
import { ProfileView } from '@/components/ProfileView';
import { HistoryView } from '@/components/HistoryView';
import { RulesView } from '@/components/RulesView';

export default function Home() {
  const { currentView, user } = useApp();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-accent-500 to-primary-600">
        <div className="text-white text-xl">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 pb-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
            PartyGussy
          </h1>
          <p className="text-gray-600">Задавай вопросы, отвечай смешно, побеждай!</p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          {currentView === 'play' && <PlayView />}
          {currentView === 'profile' && <ProfileView />}
          {currentView === 'history' && <HistoryView />}
          {currentView === 'rules' && <RulesView />}
        </div>

        <Menu />
      </div>
    </div>
  );
}

