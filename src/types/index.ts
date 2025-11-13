// 勘定科目の種類
export enum AccountType {
  ASSET = 'asset',           // 資産
  LIABILITY = 'liability',   // 負債
  EQUITY = 'equity',        // 純資産（資本）
  REVENUE = 'revenue',      // 収益
  EXPENSE = 'expense'       // 費用
}

// 勘定科目
export interface Account {
  id: string;
  name: string;
  type: AccountType;
  description: string;
  examples: string[];
}

// 仕訳の種類
export enum TransactionSide {
  DEBIT = 'debit',   // 借方
  CREDIT = 'credit'  // 貸方
}

// 仕訳エントリ
export interface JournalEntry {
  account: string;
  side: TransactionSide;
  amount: number;
}

// 取引（仕訳問題）
export interface Transaction {
  id: string;
  description: string;
  date: string;
  entries: JournalEntry[];
  hint?: string;
  category: string;
}

// クイズ問題
export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// 学習進捗
export interface Progress {
  completedLessons: string[];
  quizScores: {
    [quizId: string]: {
      score: number;
      attempts: number;
      lastAttempt: string;
    };
  };
  totalStudyTime: number; // 分単位
  lastStudyDate: string;
}

// レッスン
export interface Lesson {
  id: string;
  title: string;
  category: string;
  content: string;
  order: number;
  estimatedTime: number; // 分単位
}
