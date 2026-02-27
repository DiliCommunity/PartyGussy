'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/providers';
import { formatTimeRemaining } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Send, Trophy, Users } from 'lucide-react';

interface Question {
  id: string;
  text: string;
  status: 'active' | 'voting' | 'finished';
  expiresAt: string;
  votingEndsAt?: string;
}

interface Answer {
  id: string;
  text: string;
  votes: number;
  userId: string;
}

export function PlayView() {
  const { user } = useApp();
  const [question, setQuestion] = useState<Question | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [myAnswer, setMyAnswer] = useState<Answer | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [timeRemaining, setTimeRemaining] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [duration, setDuration] = useState(60);
  const [showCreateQuestion, setShowCreateQuestion] = useState(false);
  const [votedAnswers, setVotedAnswers] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadQuestion();
  }, []);

  useEffect(() => {
    if (!question) return;
    
    const interval = setInterval(() => {
      checkStatus();
      const expiresAt = new Date(question.expiresAt);
      setTimeRemaining(formatTimeRemaining(expiresAt));
    }, 1000);

    return () => clearInterval(interval);
  }, [question]);

  const loadQuestion = async () => {
    try {
      const res = await fetch('/api/questions');
      const data = await res.json();
      if (data.question) {
        setQuestion(data.question);
        loadAnswers(data.question.id);
        checkMyAnswer(data.question.id);
      }
    } catch (error) {
      console.error('Load question error:', error);
    }
  };

  const checkStatus = async () => {
    try {
      const questionId = question?.id;
      const res = await fetch(questionId ? `/api/game/check-status?questionId=${questionId}` : '/api/game/check-status');
      const data = await res.json();
      if (data.question) {
        setQuestion(data.question);
        if (data.question.status === 'voting') {
          loadAnswers(data.question.id);
        }
      } else if (data.status === 'no_question') {
        setQuestion(null);
        setAnswers([]);
        setMyAnswer(null);
      }
    } catch (error) {
      console.error('Check status error:', error);
    }
  };

  const loadAnswers = async (questionId: string) => {
    try {
      const res = await fetch(`/api/answers?questionId=${questionId}`);
      const data = await res.json();
      setAnswers(data.answers || []);
    } catch (error) {
      console.error('Load answers error:', error);
    }
  };

  const checkMyAnswer = async (questionId: string) => {
    if (!user) return;
    try {
      const res = await fetch(`/api/answers?questionId=${questionId}&userId=${user.id}`);
      const data = await res.json();
      if (data.answer) {
        setMyAnswer(data.answer);
      }
    } catch (error) {
      console.error('Check my answer error:', error);
    }
  };

  const createQuestion = async () => {
    if (!user || !questionText.trim() || questionText.length > 150) return;
    
    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          text: questionText,
          duration,
        }),
      });
      const data = await res.json();
      if (data.question) {
        setQuestion(data.question);
        setShowCreateQuestion(false);
        setQuestionText('');
      }
    } catch (error) {
      console.error('Create question error:', error);
    }
  };

  const submitAnswer = async () => {
    if (!user || !question || !answerText.trim()) return;
    
    try {
      const res = await fetch('/api/answers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: question.id,
          userId: user.id,
          text: answerText,
        }),
      });
      const data = await res.json();
      if (data.answer) {
        setMyAnswer(data.answer);
        setAnswerText('');
        loadAnswers(question.id);
      }
    } catch (error) {
      console.error('Submit answer error:', error);
    }
  };

  const vote = async (answerId: string) => {
    if (!user || !question || votedAnswers.has(answerId)) return;
    
    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: question.id,
          answerId,
          userId: user.id,
          anonymous: false,
        }),
      });
      const data = await res.json();
      if (data.vote) {
        setVotedAnswers(new Set([...votedAnswers, answerId]));
        loadAnswers(question.id);
      }
    } catch (error) {
      console.error('Vote error:', error);
    }
  };

  if (!question) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-6">Нет активных вопросов</p>
        <button
          onClick={() => setShowCreateQuestion(true)}
          className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Создать вопрос
        </button>

        <AnimatePresence>
          {showCreateQuestion && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-6 p-6 bg-gray-50 rounded-lg"
            >
              <textarea
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Введите вопрос (до 150 символов)"
                maxLength={150}
                className="w-full p-3 border rounded-lg mb-4 resize-none"
                rows={3}
              />
              <div className="flex items-center gap-4 mb-4">
                <label className="text-sm text-gray-600">Длительность (минуты):</label>
                <input
                  type="number"
                  min="5"
                  max="120"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-20 p-2 border rounded"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={createQuestion}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Создать
                </button>
                <button
                  onClick={() => setShowCreateQuestion(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Отмена
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Текущий вопрос</h2>
          {question.status === 'active' && (
            <div className="flex items-center gap-2 text-primary-600">
              <Clock size={20} />
              <span className="font-semibold">{timeRemaining}</span>
            </div>
          )}
        </div>
        
        <div className="p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg border-2 border-primary-200">
          <p className="text-lg font-medium text-gray-800">{question.text}</p>
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Users size={16} />
            <span>{answers.length} ответов</span>
          </div>
          {question.status === 'voting' && (
            <div className="flex items-center gap-1">
              <Trophy size={16} />
              <span>Голосование</span>
            </div>
          )}
        </div>
      </div>

      {question.status === 'active' && (
        <div className="mb-6">
          {!myAnswer ? (
            <div>
              <textarea
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                placeholder="Ваш смешной ответ..."
                className="w-full p-4 border-2 border-gray-300 rounded-lg mb-3 resize-none focus:border-primary-500 focus:outline-none"
                rows={4}
              />
              <button
                onClick={submitAnswer}
                disabled={!answerText.trim()}
                className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Отправить ответ
              </button>
            </div>
          ) : (
            <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
              <p className="text-green-800 font-medium mb-2">Ваш ответ:</p>
              <p className="text-gray-700">{myAnswer.text}</p>
            </div>
          )}
        </div>
      )}

      {question.status === 'voting' && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-gray-800">Голосуйте за лучшие ответы!</h3>
          <div className="space-y-3">
            {answers.map((answer, index) => (
              <motion.div
                key={answer.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-4 rounded-lg border-2 ${
                  index < 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300' : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="flex-1 text-gray-800">{answer.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{answer.votes}</div>
                      <div className="text-xs text-gray-500">голосов</div>
                    </div>
                    {index < 3 && (
                      <div className="text-3xl">
                        {index === 0 && '🥇'}
                        {index === 1 && '🥈'}
                        {index === 2 && '🥉'}
                      </div>
                    )}
                    <button
                      onClick={() => vote(answer.id)}
                      disabled={votedAnswers.has(answer.id) || answer.userId === user?.id}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      {votedAnswers.has(answer.id) ? '✓' : 'Голосовать'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {question.status === 'finished' && (
        <div className="text-center py-8">
          <Trophy size={48} className="mx-auto mb-4 text-yellow-500" />
          <p className="text-xl font-bold text-gray-800 mb-2">Игра завершена!</p>
          <p className="text-gray-600">Победители получили награды</p>
        </div>
      )}
    </div>
  );
}

