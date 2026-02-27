import { NextRequest, NextResponse } from 'next/server';
import { createAnswer, getAnswersByQuestionId, getUserAnswer } from '@/lib/db';
import { z } from 'zod';

const answerSchema = z.object({
  questionId: z.string(),
  userId: z.string(),
  text: z.string().min(1).max(500),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const questionId = searchParams.get('questionId');
    const userId = searchParams.get('userId');

    if (!questionId) {
      return NextResponse.json({ error: 'questionId is required' }, { status: 400 });
    }

    if (userId) {
      const answer = await getUserAnswer(questionId, userId);
      return NextResponse.json({ answer });
    }

    const answers = await getAnswersByQuestionId(questionId);
    return NextResponse.json({ answers });
  } catch (error) {
    console.error('Get answers error:', error);
    return NextResponse.json({ error: 'Failed to get answers' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = answerSchema.parse(body);

    // Check if user already answered
    const existing = await getUserAnswer(data.questionId, data.userId);
    if (existing) {
      return NextResponse.json({ error: 'Already answered' }, { status: 400 });
    }

    const answer = await createAnswer(data.questionId, data.userId, data.text);
    return NextResponse.json({ answer });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('Create answer error:', error);
    return NextResponse.json({ error: 'Failed to create answer' }, { status: 500 });
  }
}

