import { NextRequest, NextResponse } from 'next/server';
import { getUserOrCreate } from '@/lib/db';
import { detectPlatform, getTelegramUser, getVKUser, getWebUser } from '@/lib/platform';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { platform, initData, signedRequest, sessionId } = body;

    let platformUser;
    
    if (platform === 'telegram' && initData) {
      platformUser = getTelegramUser(initData);
    } else if (platform === 'vk' && signedRequest) {
      platformUser = getVKUser(signedRequest);
    } else if (platform === 'web') {
      platformUser = getWebUser(sessionId);
    } else {
      const detectedPlatform = detectPlatform(req);
      platformUser = getWebUser(sessionId || `web_${Date.now()}`);
    }

    if (!platformUser) {
      return NextResponse.json({ error: 'Invalid platform data' }, { status: 400 });
    }

    const user = await getUserOrCreate(
      platformUser.platform,
      platformUser.platformUserId,
      platformUser.username,
      platformUser.avatar
    );

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}

