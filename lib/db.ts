import { sql } from '@vercel/postgres';
import { kv } from '@vercel/kv';

export interface User {
  id: string;
  platform: 'web' | 'telegram' | 'vk';
  platformUserId: string;
  username?: string;
  avatar?: string;
  coins: number;
  createdAt: Date;
}

export interface Question {
  id: string;
  userId: string;
  text: string;
  duration: number; // minutes
  status: 'active' | 'voting' | 'finished';
  createdAt: Date;
  expiresAt: Date;
  votingEndsAt?: Date;
}

export interface Answer {
  id: string;
  questionId: string;
  userId: string;
  text: string;
  votes: number;
  createdAt: Date;
}

export interface Vote {
  id: string;
  questionId: string;
  answerId: string;
  userId: string;
  anonymous: boolean;
  createdAt: Date;
}

// Database initialization
export async function initDatabase() {
  try {
    // Create users table
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(255) PRIMARY KEY,
        platform VARCHAR(50) NOT NULL,
        platform_user_id VARCHAR(255) NOT NULL,
        username VARCHAR(255),
        avatar TEXT,
        coins INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(platform, platform_user_id)
      )
    `;

    // Create questions table
    await sql`
      CREATE TABLE IF NOT EXISTS questions (
        id VARCHAR(255) PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL REFERENCES users(id),
        text VARCHAR(150) NOT NULL,
        duration INTEGER NOT NULL,
        status VARCHAR(50) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT NOW(),
        expires_at TIMESTAMP NOT NULL,
        voting_ends_at TIMESTAMP
      )
    `;

    // Create answers table
    await sql`
      CREATE TABLE IF NOT EXISTS answers (
        id VARCHAR(255) PRIMARY KEY,
        question_id VARCHAR(255) NOT NULL REFERENCES questions(id),
        user_id VARCHAR(255) NOT NULL REFERENCES users(id),
        text TEXT NOT NULL,
        votes INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `;

    // Create votes table
    await sql`
      CREATE TABLE IF NOT EXISTS votes (
        id VARCHAR(255) PRIMARY KEY,
        question_id VARCHAR(255) NOT NULL REFERENCES questions(id),
        answer_id VARCHAR(255) NOT NULL REFERENCES answers(id),
        user_id VARCHAR(255) NOT NULL REFERENCES users(id),
        anonymous BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(question_id, user_id, answer_id)
      )
    `;

    // Create indexes
    await sql`CREATE INDEX IF NOT EXISTS idx_questions_status ON questions(status)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_questions_expires_at ON questions(expires_at)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_answers_question_id ON answers(question_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_votes_question_id ON votes(question_id)`;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

// User functions
export async function getUserOrCreate(
  platform: 'web' | 'telegram' | 'vk',
  platformUserId: string,
  username?: string,
  avatar?: string
): Promise<User> {
  const result = await sql`
    SELECT * FROM users 
    WHERE platform = ${platform} AND platform_user_id = ${platformUserId}
  `;

  if (result.rows.length > 0) {
    return result.rows[0] as User;
  }

  const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  await sql`
    INSERT INTO users (id, platform, platform_user_id, username, avatar, coins)
    VALUES (${id}, ${platform}, ${platformUserId}, ${username || null}, ${avatar || null}, 0)
  `;

  return {
    id,
    platform,
    platformUserId,
    username,
    avatar,
    coins: 0,
    createdAt: new Date(),
  };
}

export async function getUserById(id: string): Promise<User | null> {
  const result = await sql`SELECT * FROM users WHERE id = ${id}`;
  return result.rows[0] as User || null;
}

export async function updateUserCoins(userId: string, coins: number): Promise<void> {
  await sql`UPDATE users SET coins = ${coins} WHERE id = ${userId}`;
}

// Question functions
export async function createQuestion(
  userId: string,
  text: string,
  duration: number
): Promise<Question> {
  const id = `q_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const createdAt = new Date();
  const expiresAt = new Date(createdAt.getTime() + duration * 60 * 1000);

  await sql`
    INSERT INTO questions (id, user_id, text, duration, status, created_at, expires_at)
    VALUES (${id}, ${userId}, ${text}, ${duration}, 'active', ${createdAt.toISOString()}, ${expiresAt.toISOString()})
  `;

  // Cache in Redis
  try {
    await kv.set(`question:${id}`, JSON.stringify({
      id,
      userId,
      text,
      duration,
      status: 'active',
      createdAt: createdAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
    }), { ex: duration * 60 });
  } catch (error) {
    console.error('Redis cache error:', error);
    // Continue even if Redis fails
  }

  return {
    id,
    userId,
    text,
    duration,
    status: 'active',
    createdAt,
    expiresAt,
  };
}

export async function getActiveQuestion(): Promise<Question | null> {
  const result = await sql`
    SELECT * FROM questions 
    WHERE status = 'active' AND expires_at > NOW()
    ORDER BY created_at DESC
    LIMIT 1
  `;
  return result.rows[0] as Question || null;
}

export async function getQuestionById(id: string): Promise<Question | null> {
  const result = await sql`SELECT * FROM questions WHERE id = ${id}`;
  return result.rows[0] as Question || null;
}

export async function updateQuestionStatus(
  id: string,
  status: 'active' | 'voting' | 'finished',
  votingEndsAt?: Date
): Promise<void> {
  await sql`
    UPDATE questions 
    SET status = ${status}, voting_ends_at = ${votingEndsAt?.toISOString() || null}
    WHERE id = ${id}
  `;
}

// Answer functions
export async function createAnswer(
  questionId: string,
  userId: string,
  text: string
): Promise<Answer> {
  const id = `a_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const createdAt = new Date();

  await sql`
    INSERT INTO answers (id, question_id, user_id, text, votes, created_at)
    VALUES (${id}, ${questionId}, ${userId}, ${text}, 0, ${createdAt.toISOString()})
  `;

  return {
    id,
    questionId,
    userId,
    text,
    votes: 0,
    createdAt,
  };
}

export async function getAnswersByQuestionId(questionId: string): Promise<Answer[]> {
  const result = await sql`
    SELECT * FROM answers 
    WHERE question_id = ${questionId}
    ORDER BY votes DESC, created_at ASC
  `;
  return result.rows as Answer[];
}

export async function getUserAnswer(questionId: string, userId: string): Promise<Answer | null> {
  const result = await sql`
    SELECT * FROM answers 
    WHERE question_id = ${questionId} AND user_id = ${userId}
    LIMIT 1
  `;
  return result.rows[0] as Answer || null;
}

// Vote functions
export async function createVote(
  questionId: string,
  answerId: string,
  userId: string,
  anonymous: boolean
): Promise<Vote> {
  const id = `v_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const createdAt = new Date();

  // Check if user already voted for this answer
  const existing = await sql`
    SELECT * FROM votes 
    WHERE question_id = ${questionId} AND user_id = ${userId} AND answer_id = ${answerId}
  `;

  if (existing.rows.length > 0) {
    throw new Error('Already voted for this answer');
  }

  // Check if user is voting for their own answer
  const answer = await sql`SELECT user_id FROM answers WHERE id = ${answerId}`;
  if (answer.rows[0]?.user_id === userId) {
    throw new Error('Cannot vote for your own answer');
  }

  await sql`
    INSERT INTO votes (id, question_id, answer_id, user_id, anonymous, created_at)
    VALUES (${id}, ${questionId}, ${answerId}, ${userId}, ${anonymous}, ${createdAt.toISOString()})
  `;

  // Update answer votes count
  await sql`
    UPDATE answers 
    SET votes = votes + 1 
    WHERE id = ${answerId}
  `;

  return {
    id,
    questionId,
    answerId,
    userId,
    anonymous,
    createdAt,
  };
}

export async function getUserVotes(questionId: string, userId: string): Promise<Vote[]> {
  const result = await sql`
    SELECT * FROM votes 
    WHERE question_id = ${questionId} AND user_id = ${userId}
  `;
  return result.rows as Vote[];
}

// History functions
export async function getUserQuestions(userId: string, limit = 10): Promise<Question[]> {
  const result = await sql`
    SELECT * FROM questions 
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  return result.rows as Question[];
}

export async function getUserAnswers(userId: string, limit = 10): Promise<Answer[]> {
  const result = await sql`
    SELECT * FROM answers 
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  return result.rows as Answer[];
}

