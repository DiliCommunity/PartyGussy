'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  platform: 'web' | 'telegram' | 'vk';
  platformUserId: string;
  username?: string;
  avatar?: string;
  coins: number;
  createdAt: Date;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  currentView: 'play' | 'profile' | 'history' | 'rules';
  setCurrentView: (view: 'play' | 'profile' | 'history' | 'rules') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within Providers');
  }
  return context;
}

export function Providers({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'play' | 'profile' | 'history' | 'rules'>('play');

  useEffect(() => {
    // Detect platform and authenticate
    const initAuth = async () => {
      try {
        // Check for Telegram Mini App
        if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
          const tg = (window as any).Telegram.WebApp;
          tg.ready();
          tg.expand();

          const initData = tg.initData;
          const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ platform: 'telegram', initData }),
          });
          const data = await response.json();
          if (data.user) setUser(data.user);
          return;
        }

        // Check for VK Mini App
        if (typeof window !== 'undefined' && (window as any).vkBridge) {
          const vk = (window as any).vkBridge;
          vk.send('VKWebAppInit');
          
          vk.subscribe((e: any) => {
            if (e.detail.type === 'VKWebAppGetUserInfoResult') {
              const userInfo = e.detail.data;
              fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  platform: 'vk',
                  signedRequest: userInfo.signed_request || window.location.search,
                }),
              })
                .then((r) => r.json())
                .then((data) => {
                  if (data.user) setUser(data.user);
                });
            }
          });
          
          vk.send('VKWebAppGetUserInfo');
          return;
        }
        
        // Check for VK via URL params
        if (typeof window !== 'undefined' && window.location.search.includes('vk_')) {
          const urlParams = new URLSearchParams(window.location.search);
          const signedRequest = urlParams.toString();
          const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              platform: 'vk',
              signedRequest,
            }),
          });
          const data = await response.json();
          if (data.user) setUser(data.user);
          return;
        }

        // Web platform - use session
        const sessionId = localStorage.getItem('sessionId') || `web_${Date.now()}`;
        localStorage.setItem('sessionId', sessionId);
        
        const response = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ platform: 'web', sessionId }),
        });
        const data = await response.json();
        if (data.user) setUser(data.user);
      } catch (error) {
        console.error('Auth init error:', error);
      }
    };

    initAuth();
  }, []);

  return (
    <AppContext.Provider value={{ user, setUser, currentView, setCurrentView }}>
      {children}
    </AppContext.Provider>
  );
}

