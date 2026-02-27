'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function VKPage() {
  useEffect(() => {
    // Load VK Bridge SDK
    if (typeof window !== 'undefined' && !window.vkBridge) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@vkontakte/vk-bridge/dist/vk-bridge.min.js';
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <>
      <Script src="https://unpkg.com/@vkontakte/vk-bridge/dist/vk-bridge.min.js" strategy="beforeInteractive" />
      <div className="min-h-screen">
        {/* The main app will be rendered here */}
      </div>
    </>
  );
}

