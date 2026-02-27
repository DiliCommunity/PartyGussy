import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Handle Telegram webhook updates
    if (body.message) {
      const { chat, text } = body.message;
      
      // You can add bot commands handling here
      // For now, just acknowledge the webhook
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Telegram webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  // Telegram webhook verification
  return NextResponse.json({ status: 'ok' });
}

