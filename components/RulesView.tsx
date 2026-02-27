'use client';

import { motion } from 'framer-motion';
import { HelpCircle, Clock, MessageSquare, Trophy, Coins, Users } from 'lucide-react';

const rules = [
  {
    icon: HelpCircle,
    title: 'Задай вопрос',
    description: 'Создай анонимный вопрос до 150 символов и выбери время его активности (от 5 минут до 2 часов)',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Clock,
    title: 'Жди ответов',
    description: 'Пока вопрос активен, другие игроки могут присоединиться и ответить на него. Чем смешнее ответ, тем лучше!',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: MessageSquare,
    title: 'Отвечай смешно',
    description: 'Напиши самый смешной и оригинальный ответ. Один вопрос - один ответ от каждого игрока.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: Users,
    title: 'Голосуй',
    description: 'После истечения времени начинается голосование. Голосуй за лучшие ответы (не за свой!). Можно голосовать анонимно.',
    color: 'from-orange-400 to-red-500',
  },
  {
    icon: Trophy,
    title: 'Побеждай',
    description: 'Топ-3 ответа с наибольшим количеством голосов получают награды: 1 место - 100 монет, 2 место - 50 монет, 3 место - 25 монет',
    color: 'from-yellow-400 to-amber-500',
  },
  {
    icon: Coins,
    title: 'Копи монеты',
    description: 'Зарабатывай монеты за победы и используй их для будущих функций игры. Стань лучшим игроком!',
    color: 'from-indigo-400 to-purple-500',
  },
];

export function RulesView() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Правила игры</h2>

      <div className="space-y-4">
        {rules.map((rule, index) => {
          const Icon = rule.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-r ${rule.color} p-6 rounded-xl text-white`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-lg">
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{rule.title}</h3>
                  <p className="text-white/90">{rule.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl border-2 border-primary-200"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-2">💡 Совет</h3>
        <p className="text-gray-700">
          Будь креативным! Самые смешные и неожиданные ответы получают больше голосов. 
          Не бойся экспериментировать и веселиться!
        </p>
      </motion.div>
    </div>
  );
}

