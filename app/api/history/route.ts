import { NextRequest, NextResponse } from 'next/server';
import { getUserQuestions, getUserAnswers } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const type = searchParams.get('type') || 'all';

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    if (type === 'questions') {
      const questions = await getUserQuestions(userId);
      return NextResponse.json({ questions });
    }

    if (type === 'answers') {
      const answers = await getUserAnswers(userId);
      return NextResponse.json({ answers });
    }

    const [questions, answers] = await Promise.all([
      getUserQuestions(userId),
      getUserAnswers(userId),
    ]);

    return NextResponse.json({ questions, answers });
  } catch (error) {
    console.error('Get history error:', error);
    return NextResponse.json({ error: 'Failed to get history' }, { status: 500 });
  }
}

