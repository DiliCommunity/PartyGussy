import { NextRequest, NextResponse } from 'next/server';
import { createVote, getUserVotes } from '@/lib/db';
import { z } from 'zod';

const voteSchema = z.object({
  questionId: z.string(),
  answerId: z.string(),
  userId: z.string(),
  anonymous: z.boolean().default(false),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const questionId = searchParams.get('questionId');
    const userId = searchParams.get('userId');

    if (!questionId || !userId) {
      return NextResponse.json({ error: 'questionId and userId are required' }, { status: 400 });
    }

    const votes = await getUserVotes(questionId, userId);
    return NextResponse.json({ votes });
  } catch (error) {
    console.error('Get votes error:', error);
    return NextResponse.json({ error: 'Failed to get votes' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = voteSchema.parse(body);

    const vote = await createVote(data.questionId, data.answerId, data.userId, data.anonymous);
    return NextResponse.json({ vote });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error('Create vote error:', error);
    return NextResponse.json({ error: 'Failed to create vote' }, { status: 500 });
  }
}

