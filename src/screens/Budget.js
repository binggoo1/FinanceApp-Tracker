import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TextInput, Platform, TouchableOpacity, Alert, Dimensions, StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

function BudgetProgressCard({ icon, color, category, spent, limit, percent }) {
  const pct = Math.min(percent, 100);
  const isOver = spent > limit && limit > 0;
  const barColor = pct < 50 ? '#10B981' : pct < 80 ? '#FBBF24' : '#EF4444';
  const fmt = (n) => 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return (
    <View style={styles.progressCard}>
      <View style={styles.progressHeader}>
        <View style={[styles.progressIcon, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={18} color={color} />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.progressCategory}>{category}</Text>
          <Text style={styles.progressSub}>{fmt(spent)} dari {fmt(limit)}</Text>
        </View>
        <Text style={[styles.progressPct, { color: barColor }]}>{pct.toFixed(0)}%</Text>
      </View>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: barColor }]} />
      </View>
    </View>
  );
}

export default function Budget({
  transactions,
  foodLimit, setFoodLimit,
  studyLimit, setStudyLimit,
  playLimit, setPlayLimit,
}) {
  const [localFood, setLocalFood] = useState(foodLimit);
  const [localStudy, setLocalStudy] = useState(studyLimit);
  const [localPlay, setLocalPlay] = useState(playLimit);

  useEffect(() => {
    setLocalFood(foodLimit);
    setLocalStudy(studyLimit);
    setLocalPlay(playLimit);
  }, [foodLimit, studyLimit, playLimit]);

  const getSpent = (keywords) =>
    transactions
      .filter(i => i.type === 'expense' && keywords.some(k => i.title.toLowerCase().includes(k)))
      .reduce((s, i) => s + i.amount, 0);

  const foodSpent = getSpent(['makan', 'minum', 'warteg', 'kafe', 'kopi', 'cemilan']);
  const studySpent = getSpent(['kuliah', 'kos', 'buku', 'ukt', 'semester', 'print', 'fotokopi', 'spp']);
  const playSpent = getSpent(['main', 'game', 'bioskop', 'nonton', 'liburan', 'jalan', 'healing', 'nongkrong']);

  const fL = parseFloat(foodLimit) || 0;
  const sL = parseFloat(studyLimit) || 0;
  const pL = parseFloat(playLimit) || 0;

  const totalLimit = fL + sL + pL;
  const totalSpent = foodSpent + studySpent + playSpent;
  const totalPct = totalLimit > 0 ? Math.min((totalSpent / totalLimit) * 100, 100) : 0;

  const fmt = (n) => 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  const handleSave = () => {
    setFoodLimit(localFood || '0');
    setStudyLimit(localStudy || '0');
    setPlayLimit(localPlay || '0');
    Alert.alert('Berhasil', 'Batas anggaran diperbarui!');
  };

  const BUDGETS = [
    { icon: 'fast-food-outline', color: '#F59E0B', category: 'Makanan', spent: foodSpent, limit: fL, percent: fL > 0 ? (foodSpent / fL) * 100 : 0 },
    { icon: 'book-outline', color: '#6366F1', category: 'Kuliah & Kos', spent: studySpent, limit: sL, percent: sL > 0 ? (studySpent / sL) * 100 : 0 },
    { icon: 'game-controller-outline', color: '#EC4899', category: 'Hiburan', spent: playSpent, limit: pL, percent: pL > 0 ? (playSpent / pL) * 100 : 0 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <Text style={styles.header}>Anggaran</Text>
        <Text style={styles.headerSub}>scroll ke bawah dan atur limit ↓</Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryLabel}>TOTAL TERPAKAI</Text>
            <Text style={styles.summaryAmount}>{fmt(totalSpent)}</Text>
            <Text style={styles.summaryLimit}>dari {fmt(totalLimit)}</Text>
          </View>
          <View style={styles.summaryRight}>
            <View style={styles.ringOuter}>
              <View style={styles.ringInner}>
                <Text style={styles.ringPct}>{totalPct.toFixed(0)}%</Text>
                <Text style={styles.ringLabel}>Terpakai</Text>
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.sectionLabel}>ATUR PEMALLIMIT</Text>
        <View style={styles.limitCard}>
          {[
            { label: 'Makanan', icon: 'fast-food-outline', color: '#F59E0B', val: localFood, set: setLocalFood, spent: foodSpent },
            { label: 'Kuliah & Kos', icon: 'book-outline', color: '#6366F1', val: localStudy, set: setLocalStudy, spent: studySpent },
            { label: 'Hiburan', icon: 'game-controller-outline', color: '#EC4899', val: localPlay, set: setLocalPlay, spent: playSpent },
          ].map((item, i) => (
            <View key={i} style={[styles.limitRow, i < 2 && styles.limitBorder]}>
              <View style={[styles.limitIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.limitLabel}>{item.label}</Text>
                <Text style={styles.limitSpent}>{fmt(item.spent)} of {item.val || '0'}</Text>
              </View>
              <TextInput
                style={styles.limitInput}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor="#374151"
                value={item.val}
                onChangeText={item.set}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
          <Text style={styles.saveBtnText}>Terapkan Anggaran</Text>
        </TouchableOpacity>

        <Text style={styles.sectionLabel}>scroll ke bawah untuk limit.</Text>
        {BUDGETS.map((b, i) => (
          <BudgetProgressCard key={i} {...b} />
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  scroll: { paddingHorizontal: 16, paddingTop: Platform.OS === 'android' ? 20 : 10, paddingBottom: 40 },

  header: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  headerSub: { fontSize: 12, color: '#4B5563', marginTop: 2, marginBottom: 20 },

  summaryCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(124, 58, 237, 0.2)',
  },
  summaryLeft: { flex: 1 },
  summaryLabel: { fontSize: 10, color: '#6B7280', fontWeight: '700', letterSpacing: 1.2, marginBottom: 6 },
  summaryAmount: { fontSize: 22, fontWeight: '800', color: '#FFFFFF' },
  summaryLimit: { fontSize: 12, color: '#4B5563', marginTop: 4 },
  summaryRight: { marginLeft: 16 },
  ringOuter: {
    width: 80, height: 80, borderRadius: 40,
    borderWidth: 4, borderColor: '#7C3AED',
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(124, 58, 237, 0.1)',
  },
  ringInner: { alignItems: 'center' },
  ringPct: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  ringLabel: { fontSize: 9, color: '#6B7280', fontWeight: '600' },

  sectionLabel: {
    fontSize: 11, color: '#6B7280', fontWeight: '700', letterSpacing: 1.2,
    marginBottom: 12, textTransform: 'uppercase',
  },

  limitCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  limitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  limitBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  limitIcon: {
    width: 40, height: 40, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  limitLabel: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  limitSpent: { fontSize: 11, color: '#4B5563', marginTop: 2 },
  limitInput: {
    backgroundColor: '#0F0F1A',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'right',
    minWidth: 90,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },

  saveBtn: {
    backgroundColor: '#7C3AED',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 28,
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  progressCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  progressHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  progressIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  progressCategory: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  progressSub: { fontSize: 11, color: '#4B5563', marginTop: 2 },
  progressPct: { fontSize: 15, fontWeight: '800' },
  barBg: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' },
  barFill: { height: '100%', borderRadius: 3 },
});