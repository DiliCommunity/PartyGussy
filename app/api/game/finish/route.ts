import { NextRequest, NextResponse } from 'next/server';
import { getQuestionById, getAnswersByQuestionId, updateQuestionStatus, updateUserCoins, getUserById } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { questionId } = await req.json();

    if (!questionId) {
      return NextResponse.json({ error: 'questionId is required' }, { status: 400 });
    }

    const question = await getQuestionById(questionId);
    if (!question) {
      return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    }

    if (question.status !== 'voting') {
      return NextResponse.json({ error: 'Question is not in voting stage' }, { status: 400 });
    }

    // Get top 3 answers
    const answers = await getAnswersByQuestionId(questionId);
    const topAnswers = answers.slice(0, 3);

    // Award coins: 1st place - 100, 2nd place - 50, 3rd place - 25
    const rewards = [100, 50, 25];
    
    for (let i = 0; i < topAnswers.length; i++) {
      const answer = topAnswers[i];
      const user = await getUserById(answer.userId);
      if (user) {
        await updateUserCoins(user.id, user.coins + rewards[i]);
      }
    }

    // Update question status
    await updateQuestionStatus(questionId, 'finished');

    return NextResponse.json({
      winners: topAnswers.map((answer, index) => ({
        answer,
        position: index + 1,
        reward: rewards[index],
      })),
    });
  } catch (error) {
    console.error('Finish game error:', error);
    return NextResponse.json({ error: 'Failed to finish game' }, { status: 500 });
  }
}

