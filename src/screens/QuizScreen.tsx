import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { quizzes } from '../data/quizzes';
import { Quiz } from '../types';

export default function QuizScreen() {
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);

  const categories = Array.from(new Set(quizzes.map((q) => q.category)));

  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const selectAnswer = (index: number) => {
    if (!showResult) {
      setSelectedAnswer(index);
    }
  };

  const checkAnswer = () => {
    if (selectedAnswer === null || !selectedQuiz) return;

    setShowResult(true);
    const isCorrect = selectedAnswer === selectedQuiz.correctAnswer;

    if (isCorrect) {
      setScore(score + 1);
    }
    setTotalAnswered(totalAnswered + 1);
  };

  const nextQuiz = () => {
    setSelectedQuiz(null);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '#10b981';
      case 'medium':
        return '#f59e0b';
      case 'hard':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '初級';
      case 'medium':
        return '中級';
      case 'hard':
        return '上級';
      default:
        return '';
    }
  };

  if (selectedQuiz) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.quizContainer}>
          <View style={styles.quizHeader}>
            <View style={styles.difficultyBadge}>
              <Text
                style={[
                  styles.difficultyText,
                  { color: getDifficultyColor(selectedQuiz.difficulty) },
                ]}
              >
                {getDifficultyText(selectedQuiz.difficulty)}
              </Text>
            </View>
            <Text style={styles.categoryBadge}>{selectedQuiz.category}</Text>
          </View>

          <Text style={styles.question}>{selectedQuiz.question}</Text>

          <View style={styles.optionsContainer}>
            {selectedQuiz.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === selectedQuiz.correctAnswer;
              let optionStyle = [styles.option];

              if (showResult) {
                if (isCorrect) {
                  optionStyle.push(styles.correctOption);
                } else if (isSelected) {
                  optionStyle.push(styles.wrongOption);
                }
              } else if (isSelected) {
                optionStyle.push(styles.selectedOption);
              }

              return (
                <TouchableOpacity
                  key={index}
                  style={optionStyle}
                  onPress={() => selectAnswer(index)}
                  disabled={showResult}
                  activeOpacity={0.7}
                >
                  <View style={styles.optionContent}>
                    <View style={styles.optionNumber}>
                      <Text style={styles.optionNumberText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.optionText}>{option}</Text>
                    {showResult && isCorrect && (
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color="#10b981"
                      />
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <Ionicons name="close-circle" size={24} color="#ef4444" />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {showResult && (
            <View style={styles.explanationContainer}>
              <Text style={styles.explanationTitle}>解説</Text>
              <Text style={styles.explanationText}>
                {selectedQuiz.explanation}
              </Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          {!showResult ? (
            <TouchableOpacity
              style={[
                styles.button,
                selectedAnswer === null && styles.buttonDisabled,
              ]}
              onPress={checkAnswer}
              disabled={selectedAnswer === null}
            >
              <Text style={styles.buttonText}>解答する</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.button} onPress={nextQuiz}>
              <Text style={styles.buttonText}>次の問題へ</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.scoreCard}>
        <Text style={styles.scoreTitle}>学習記録</Text>
        <View style={styles.scoreContent}>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreNumber}>{score}</Text>
            <Text style={styles.scoreLabel}>正解数</Text>
          </View>
          <View style={styles.scoreDivider} />
          <View style={styles.scoreItem}>
            <Text style={styles.scoreNumber}>{totalAnswered}</Text>
            <Text style={styles.scoreLabel}>解答数</Text>
          </View>
          <View style={styles.scoreDivider} />
          <View style={styles.scoreItem}>
            <Text style={styles.scoreNumber}>
              {totalAnswered > 0
                ? Math.round((score / totalAnswered) * 100)
                : 0}
              %
            </Text>
            <Text style={styles.scoreLabel}>正答率</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {categories.map((category) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {quizzes
              .filter((quiz) => quiz.category === category)
              .map((quiz) => (
                <TouchableOpacity
                  key={quiz.id}
                  style={styles.quizCard}
                  onPress={() => startQuiz(quiz)}
                  activeOpacity={0.7}
                >
                  <View style={styles.quizCardHeader}>
                    <View
                      style={[
                        styles.difficultyIndicator,
                        {
                          backgroundColor: getDifficultyColor(quiz.difficulty),
                        },
                      ]}
                    />
                    <Text style={styles.quizCardTitle} numberOfLines={2}>
                      {quiz.question}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#9ca3af"
                    />
                  </View>
                </TouchableOpacity>
              ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scrollView: {
    flex: 1,
  },
  scoreCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  scoreContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  scoreLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  scoreDivider: {
    width: 1,
    backgroundColor: '#e5e7eb',
  },
  categorySection: {
    marginTop: 8,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 16,
    marginBottom: 12,
  },
  quizCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quizCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  difficultyIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  quizCardTitle: {
    flex: 1,
    fontSize: 15,
    color: '#1f2937',
    lineHeight: 20,
  },
  quizContainer: {
    flex: 1,
    padding: 16,
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  difficultyText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#dbeafe',
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  question: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    lineHeight: 28,
    marginBottom: 24,
  },
  optionsContainer: {
    marginBottom: 24,
  },
  option: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  selectedOption: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  correctOption: {
    borderColor: '#10b981',
    backgroundColor: '#d1fae5',
  },
  wrongOption: {
    borderColor: '#ef4444',
    backgroundColor: '#fee2e2',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
    lineHeight: 22,
  },
  explanationContainer: {
    backgroundColor: '#fef3c7',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400e',
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 15,
    color: '#78350f',
    lineHeight: 22,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
