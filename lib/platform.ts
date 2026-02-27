import { NextRequest } from 'next/server';

export type Platform = 'web' | 'telegram' | 'vk';

export interface PlatformUser {
  platform: Platform;
  platformUserId: string;
  username?: string;
  avatar?: string;
}

export function detectPlatform(req: NextRequest): Platform {
  const userAgent = req.headers.get('user-agent') || '';
  const referer = req.headers.get('referer') || '';
  
  if (referer.includes('t.me') || userAgent.includes('Telegram')) {
    return 'telegram';
  }
  
  if (referer.includes('vk.com') || userAgent.includes('VK')) {
    return 'vk';
  }
  
  return 'web';
}

export function getTelegramUser(initData: string): PlatformUser | null {
  try {
    const urlParams = new URLSearchParams(initData);
    const userStr = urlParams.get('user');
    if (!userStr) return null;
    
    const user = JSON.parse(userStr);
    return {
      platform: 'telegram',
      platformUserId: user.id.toString(),
      username: user.username || user.first_name,
      avatar: user.photo_url,
    };
  } catch {
    return null;
  }
}

export function getVKUser(signedRequest: string): PlatformUser | null {
  try {
    // VK Mini Apps передают данные через signed_request
    // Здесь нужна валидация подписи
    const decoded = Buffer.from(signedRequest, 'base64').toString('utf-8');
    const data = JSON.parse(decoded);
    
    return {
      platform: 'vk',
      platformUserId: data.user_id?.toString() || '',
      username: data.user?.first_name,
      avatar: data.user?.photo_200,
    };
  } catch {
    return null;
  }
}

export function getWebUser(sessionId: string): PlatformUser | null {
  // Для веб-версии можно использовать сессии или localStorage
  // Пока возвращаем временного пользователя
  return {
    platform: 'web',
    platformUserId: sessionId || `web_${Date.now()}`,
    username: 'Гость',
  };
}

