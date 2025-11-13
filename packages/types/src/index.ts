// ユーザー関連の型定義
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserRegistration {
  email: string;
  password: string;
  name: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// 問題関連の型定義
export interface Quiz {
  id: string;
  title: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  question: string;
  options: QuizOption[];
  correctAnswer: string;
  explanation: string;
  createdAt: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizAnswer {
  quizId: string;
  userId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  answeredAt: string;
}

// 学習進捗の型定義
export interface LearningProgress {
  userId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  progress: number; // 0-100
}

export interface UserStats {
  userId: string;
  totalQuizzes: number;
  correctAnswers: number;
  accuracy: number; // 0-100
  completedLessons: number;
  totalLessons: number;
  lastActivity: string;
}

// レッスン関連の型定義
export interface Lesson {
  id: string;
  title: string;
  category: string;
  content: string;
  estimatedTime: number; // minutes
  order: number;
  createdAt: string;
}

// API レスポンスの型定義
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// DynamoDB テーブルの型定義
export interface DynamoDBUser {
  PK: string; // USER#${userId}
  SK: string; // PROFILE
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface DynamoDBQuizAnswer {
  PK: string; // USER#${userId}
  SK: string; // ANSWER#${quizId}#${timestamp}
  quizId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  answeredAt: string;
}

export interface DynamoDBLearningProgress {
  PK: string; // USER#${userId}
  SK: string; // LESSON#${lessonId}
  completed: boolean;
  completedAt?: string;
  progress: number;
}
