import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lessons } from '../data/lessons';
import { quizzes } from '../data/quizzes';

export default function ProgressScreen() {
  const totalLessons = lessons.length;
  const totalQuizzes = quizzes.length;

  const stats = [
    {
      label: '学習レッスン数',
      value: totalLessons,
      icon: 'book' as const,
      color: '#3b82f6',
    },
    {
      label: '利用可能な問題',
      value: totalQuizzes,
      icon: 'create' as const,
      color: '#10b981',
    },
    {
      label: '学習時間',
      value: 0,
      unit: '分',
      icon: 'time' as const,
      color: '#f59e0b',
    },
  ];

  const categories = [
    { name: '基礎', lessonsCount: 3, quizzesCount: 2 },
    { name: '仕訳', lessonsCount: 5, quizzesCount: 7 },
    { name: '勘定科目', lessonsCount: 0, quizzesCount: 2 },
    { name: '仕訳のルール', lessonsCount: 0, quizzesCount: 2 },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>学習の進捗</Text>
        <Text style={styles.headerSubtitle}>
          学習を続けて簿記3級合格を目指しましょう！
        </Text>
      </View>

      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <View
              style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}
            >
              <Ionicons name={stat.icon} size={28} color={stat.color} />
            </View>
            <Text style={styles.statValue}>
              {stat.value}
              {stat.unit && stat.unit}
            </Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>カテゴリー別の学習状況</Text>

        {categories.map((category, index) => (
          <View key={index} style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryName}>{category.name}</Text>
            </View>

            <View style={styles.categoryStats}>
              <View style={styles.categoryStat}>
                <Ionicons name="book-outline" size={18} color="#6b7280" />
                <Text style={styles.categoryStatText}>
                  レッスン: {category.lessonsCount}
                </Text>
              </View>
              <View style={styles.categoryStat}>
                <Ionicons name="create-outline" size={18} color="#6b7280" />
                <Text style={styles.categoryStatText}>
                  問題: {category.quizzesCount}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>学習のヒント</Text>
        <View style={styles.tipsContainer}>
          <View style={styles.tipItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={24}
              color="#10b981"
            />
            <Text style={styles.tipText}>
              毎日少しずつでも学習を続けることが大切です
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={24}
              color="#10b981"
            />
            <Text style={styles.tipText}>
              まずは基礎をしっかり理解しましょう
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={24}
              color="#10b981"
            />
            <Text style={styles.tipText}>
              問題を繰り返し解くことで理解が深まります
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={24}
              color="#10b981"
            />
            <Text style={styles.tipText}>
              間違えた問題は解説を読んで復習しましょう
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>簿記3級試験について</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>試験時間</Text>
            <Text style={styles.infoValue}>60分</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>合格基準</Text>
            <Text style={styles.infoValue}>70点以上</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>出題形式</Text>
            <Text style={styles.infoValue}>ネット試験</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#6b7280',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  statIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryHeader: {
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  categoryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  categoryStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryStatText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 6,
  },
  tipsContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: '#4b5563',
    marginLeft: 12,
    lineHeight: 22,
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  infoDivider: {
    width: 1,
    backgroundColor: '#e5e7eb',
  },
});
