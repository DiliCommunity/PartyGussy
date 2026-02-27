// Telegram Web App SDK will be loaded from CDN
// This file is a placeholder for local development

if (typeof window !== 'undefined' && !window.Telegram) {
  // Mock Telegram WebApp for local development
  window.Telegram = {
    WebApp: {
      initData: '',
      initDataUnsafe: {},
      version: '6.0',
      platform: 'web',
      colorScheme: 'light',
      themeParams: {},
      isExpanded: true,
      viewportHeight: window.innerHeight,
      viewportStableHeight: window.innerHeight,
      headerColor: '#ffffff',
      backgroundColor: '#ffffff',
      BackButton: {
        isVisible: false,
        onClick: () => {},
        show: () => {},
        hide: () => {},
      },
      MainButton: {
        text: '',
        color: '#3390ec',
        textColor: '#ffffff',
        isVisible: false,
        isActive: true,
        isProgressVisible: false,
        setText: () => {},
        onClick: () => {},
        show: () => {},
        hide: () => {},
        enable: () => {},
        disable: () => {},
        showProgress: () => {},
        hideProgress: () => {},
        setParams: () => {},
      },
      HapticFeedback: {
        impactOccurred: () => {},
        notificationOccurred: () => {},
        selectionChanged: () => {},
      },
      CloudStorage: {
        setItem: () => {},
        getItem: () => {},
        getItems: () => {},
        removeItem: () => {},
        removeItems: () => {},
        getKeys: () => {},
      },
      ready: () => {},
      expand: () => {},
      close: () => {},
      sendData: () => {},
      openLink: () => {},
      openTelegramLink: () => {},
      openInvoice: () => {},
      showPopup: () => {},
      showAlert: () => {},
      showConfirm: () => {},
      showScanQrPopup: () => {},
      closeScanQrPopup: () => {},
      readTextFromClipboard: () => {},
      requestWriteAccess: () => {},
      requestContact: () => {},
    },
  };
}

