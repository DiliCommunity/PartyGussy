'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/providers';
import { formatDate } from '@/lib/utils';
import { motion } from 'framer-motion';
import { MessageSquare, HelpCircle, Trophy, Clock } from 'lucide-react';

interface Question {
  id: string;
  text: string;
  status: string;
  createdAt: string;
}

interface Answer {
  id: string;
  text: string;
  votes: number;
  createdAt: string;
}

export function HistoryView() {
  const { user } = useApp();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [activeTab, setActiveTab] = useState<'questions' | 'answers'>('questions');

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user, activeTab]);

  const loadHistory = async () => {
    if (!user) return;
    
    try {
      const res = await fetch(`/api/history?userId=${user.id}&type=${activeTab}`);
      const data = await res.json();
      
      if (activeTab === 'questions') {
        setQuestions(data.questions || []);
      } else {
        setAnswers(data.answers || []);
      }
    } catch (error) {
      console.error('Load history error:', error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">История</h2>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('questions')}
          className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
            activeTab === 'questions'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Мои вопросы
        </button>
        <button
          onClick={() => setActiveTab('answers')}
          className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
            activeTab === 'answers'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Мои ответы
        </button>
      </div>

      {activeTab === 'questions' && (
        <div className="space-y-4">
          {questions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <HelpCircle size={48} className="mx-auto mb-4 opacity-50" />
              <p>Вы еще не создали ни одного вопроса</p>
            </div>
          ) : (
            questions.map((question) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <HelpCircle size={20} className="text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 font-medium mb-2">{question.text}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{formatDate(question.createdAt)}</span>
                      </div>
                      <span className={`px-2 py-1 rounded ${
                        question.status === 'active' ? 'bg-green-100 text-green-700' :
                        question.status === 'voting' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {question.status === 'active' && 'Активен'}
                        {question.status === 'voting' && 'Голосование'}
                        {question.status === 'finished' && 'Завершен'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {activeTab === 'answers' && (
        <div className="space-y-4">
          {answers.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
              <p>Вы еще не ответили ни на один вопрос</p>
            </div>
          ) : (
            answers.map((answer) => (
              <motion.div
                key={answer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-accent-100 rounded-lg">
                    <MessageSquare size={20} className="text-accent-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 font-medium mb-2">{answer.text}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{formatDate(answer.createdAt)}</span>
                      </div>
                      {answer.votes > 0 && (
                        <div className="flex items-center gap-1">
                          <Trophy size={14} className="text-yellow-500" />
                          <span className="font-semibold text-gray-700">{answer.votes} голосов</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

