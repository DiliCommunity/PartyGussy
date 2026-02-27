import { NextRequest, NextResponse } from 'next/server';
import { createQuestion, getActiveQuestion, getQuestionById } from '@/lib/db';
import { z } from 'zod';

const questionSchema = z.object({
  text: z.string().min(1).max(150),
  duration: z.number().min(5).max(120), // 5 minutes to 2 hours
  userId: z.string(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (id) {
      const question = await getQuestionById(id);
      if (!question) {
        return NextResponse.json({ error: 'Question not found' }, { status: 404 });
      }
      return NextResponse.json({ question });
    }

    const question = await getActiveQuestion();
    return NextResponse.json({ question });
  } catch (error) {
    console.error('Get question error:', error);
    return NextResponse.json({ error: 'Failed to get question' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = questionSchema.parse(body);

    const question = await createQuestion(data.userId, data.text, data.duration);
    return NextResponse.json({ question });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('Create question error:', error);
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 });
  }
}

