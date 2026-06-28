import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CATEGORY_META = {
  food: { icon: 'fast-food-outline', color: '#F59E0B' },
  study: { icon: 'book-outline', color: '#6366F1' },
  entertainment: { icon: 'game-controller-outline', color: '#EC4899' },
  rent: { icon: 'home-outline', color: '#10B981' },
  transport: { icon: 'car-outline', color: '#3B82F6' },
  other: { icon: 'ellipsis-horizontal-outline', color: '#9CA3AF' },
};

export default function TransactionItem({ title, amount, type, date, category }) {
  const meta = CATEGORY_META[category] || {
    icon: type === 'income' ? 'arrow-down-outline' : 'arrow-up-outline',
    color: type === 'income' ? '#10B981' : '#EF4444',
  };

  const formatCurrency = (num) => 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return (
    <View style={styles.card}>
      <View style={[styles.iconCircle, { backgroundColor: meta.color + '20' }]}>
        <Ionicons name={meta.icon} size={18} color={meta.color} />
      </View>
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={styles.right}>
        <View style={[styles.badge, type === 'income' ? styles.badgeIncome : styles.badgeExpense]}>
          <Ionicons
            name={type === 'income' ? 'arrow-down-outline' : 'arrow-up-outline'}
            size={10}
            color={type === 'income' ? '#10B981' : '#EF4444'}
          />
        </View>
        <Text style={[styles.amount, type === 'income' ? styles.income : styles.expense]}>
          {type === 'income' ? '+' : '-'}{formatCurrency(amount)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    padding: 14,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: { flex: 1 },
  title: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  date: { fontSize: 11, color: '#4B5563', marginTop: 3 },
  right: { alignItems: 'flex-end', gap: 4 },
  badge: {
    width: 20, height: 20, borderRadius: 6,
    justifyContent: 'center', alignItems: 'center',
  },
  badgeIncome: { backgroundColor: 'rgba(16, 185, 129, 0.15)' },
  badgeExpense: { backgroundColor: 'rgba(239, 68, 68, 0.15)' },
  amount: { fontSize: 14, fontWeight: '700' },
  income: { color: '#10B981' },
  expense: { color: '#EF4444' },
});