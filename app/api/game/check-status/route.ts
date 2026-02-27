import { NextRequest, NextResponse } from 'next/server';
import { getActiveQuestion, getQuestionById, updateQuestionStatus } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const questionId = searchParams.get('questionId');

    let question;
    if (questionId) {
      question = await getQuestionById(questionId);
    } else {
      question = await getActiveQuestion();
    }

    if (!question) {
      return NextResponse.json({ status: 'no_question' });
    }

    const now = new Date();

    // Check if question expired and needs to move to voting
    if (question.status === 'active' && question.expiresAt <= now) {
      const votingEndsAt = new Date(now.getTime() + 30 * 60 * 1000); // 30 minutes for voting
      await updateQuestionStatus(question.id, 'voting', votingEndsAt);
      question.status = 'voting';
      question.votingEndsAt = votingEndsAt;
    }

    // Check if voting period ended
    if (question.status === 'voting' && question.votingEndsAt && question.votingEndsAt <= now) {
      await updateQuestionStatus(question.id, 'finished');
      question.status = 'finished';
    }

    return NextResponse.json({ question, status: question.status });
  } catch (error) {
    console.error('Check status error:', error);
    return NextResponse.json({ error: 'Failed to check status' }, { status: 500 });
  }
}

