'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function TelegramPage() {
  useEffect(() => {
    // Load Telegram Web App SDK
    if (typeof window !== 'undefined' && !window.Telegram) {
      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-web-app.js';
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      <div className="min-h-screen">
        {/* The main app will be rendered here */}
      </div>
    </>
  );
}

