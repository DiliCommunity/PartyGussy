'use client';

import { useApp } from '@/app/providers';
import { Coins, Trophy, MessageSquare, User } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProfileView() {
  const { user } = useApp();

  if (!user) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
          {user.avatar ? (
            <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full object-cover" />
          ) : (
            <User size={48} />
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">{user.username || 'Игрок'}</h2>
        <p className="text-gray-600 text-sm">
          {user.platform === 'telegram' && 'Telegram'}
          {user.platform === 'vk' && 'VK'}
          {user.platform === 'web' && 'Веб'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-yellow-400 to-orange-500 p-6 rounded-xl text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Coins size={32} />
            <span className="text-3xl font-bold">{user.coins}</span>
          </div>
          <p className="text-sm opacity-90">Монет</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-purple-400 to-pink-500 p-6 rounded-xl text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Trophy size={32} />
            <span className="text-3xl font-bold">0</span>
          </div>
          <p className="text-sm opacity-90">Побед</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-blue-400 to-cyan-500 p-6 rounded-xl text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <MessageSquare size={32} />
            <span className="text-3xl font-bold">0</span>
          </div>
          <p className="text-sm opacity-90">Ответов</p>
        </motion.div>
      </div>

      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Статистика</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Созданных вопросов</span>
            <span className="font-semibold text-gray-800">0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Данных голосов</span>
            <span className="font-semibold text-gray-800">0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Дата регистрации</span>
            <span className="font-semibold text-gray-800">
              {new Date(user.createdAt).toLocaleDateString('ru-RU')}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

