import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList,
  Platform, StatusBar, TouchableOpacity, Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TransactionItem from '../components/TransactionItem';

const { width } = Dimensions.get('window');

const FILTERS = ['Semua', 'Pemasukan', 'Pengeluaran'];

function EmptyState() {
  return (
    <View style={styles.emptyWrap}>
      <View style={styles.emptyIconWrap}>
        <Ionicons name="receipt-outline" size={36} color="#4B5563" />
      </View>
      <Text style={styles.emptyTitle}>Belum ada transaksi</Text>
      <Text style={styles.emptyHint}>Catat pemasukan atau pengeluaran{'\n'}pertamamu sekarang</Text>
    </View>
  );
}

export default function Home({ transactions }) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  const balance = transactions.reduce(
    (t, i) => (i.type === 'income' ? t + i.amount : t - i.amount), 0
  );
  const totalIncome  = transactions.filter(i => i.type === 'income').reduce((s, i) => s + i.amount, 0);
  const totalExpense = transactions.filter(i => i.type === 'expense').reduce((s, i) => s + i.amount, 0);
  const savingRate   = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  const filtered = transactions.filter(i => {
    if (activeFilter === 'Pemasukan')  return i.type === 'income';
    if (activeFilter === 'Pengeluaran') return i.type === 'expense';
    return true;
  });

  const fmt  = (n) => 'Rp ' + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const fmtK = (n) => {
    if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1) + ' jt';
    if (n >= 1000)    return 'Rp ' + (n / 1000).toFixed(0) + ' rb';
    return 'Rp ' + n;
  };

  const ListHeader = () => (
    <View>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Selamat datang,</Text>
          <Text style={styles.name}>Gandhi 👋</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn} activeOpacity={0.8}>
          <Ionicons name="notifications-outline" size={20} color="#A78BFA" />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.blob1} />
        <View style={styles.blob2} />

        <View style={styles.heroTop}>
          <Text style={styles.heroLabel}>TOTAL SALDO</Text>
          <View style={styles.activeBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.activeBadgeText}>Dompet Aktif</Text>
          </View>
        </View>

        <Text style={styles.heroBalance}>{fmt(balance)}</Text>
        <Text style={styles.heroSub}>Informatika · {new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</Text>

        <View style={styles.heroDivider} />

        <View style={styles.heroStats}>
          <View style={styles.heroStat}>
            <View style={[styles.heroStatIcon, { backgroundColor: 'rgba(16,185,129,0.15)' }]}>
              <Ionicons name="arrow-down-outline" size={14} color="#10B981" />
            </View>
            <View style={styles.heroStatText}>
              <Text style={styles.heroStatLabel}>PEMASUKAN</Text>
              <Text style={[styles.heroStatValue, { color: '#10B981' }]}>+{fmtK(totalIncome)}</Text>
            </View>
          </View>

          <View style={styles.heroStatDivider} />

          <View style={styles.heroStat}>
            <View style={[styles.heroStatIcon, { backgroundColor: 'rgba(239,68,68,0.15)' }]}>
              <Ionicons name="arrow-up-outline" size={14} color="#EF4444" />
            </View>
            <View style={styles.heroStatText}>
              <Text style={styles.heroStatLabel}>PENGELUARAN</Text>
              <Text style={[styles.heroStatValue, { color: '#EF4444' }]}>-{fmtK(totalExpense)}</Text>
            </View>
          </View>

          <View style={styles.heroStatDivider} />

          <View style={styles.heroStat}>
            <View style={[styles.heroStatIcon, { backgroundColor: 'rgba(167,139,250,0.15)' }]}>
              <Ionicons name="trending-up-outline" size={14} color="#A78BFA" />
            </View>
            <View style={styles.heroStatText}>
              <Text style={styles.heroStatLabel}>HEMAT</Text>
              <Text style={[styles.heroStatValue, { color: '#A78BFA' }]}>{savingRate}%</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
        <Text style={styles.sectionCount}>{filtered.length} item</Text>
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
            onPress={() => setActiveFilter(f)}
            activeOpacity={0.8}
          >
            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TransactionItem
            title={item.title}
            amount={item.amount}
            type={item.type}
            date={item.date}
            category={item.category}
          />
        )}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    paddingTop: Platform.OS === 'android' ? 12 : 0,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  greeting: { fontSize: 13, color: '#6B7280', fontWeight: '500' },
  name: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginTop: 1 },
  notifBtn: {
    width: 42, height: 42, borderRadius: 14,
    backgroundColor: '#1C1C2E',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)',
  },
  notifDot: {
    position: 'absolute', top: 9, right: 9,
    width: 7, height: 7, borderRadius: 3.5,
    backgroundColor: '#EF4444',
    borderWidth: 1.5, borderColor: '#1C1C2E',
  },

  heroCard: {
    backgroundColor: '#16163A',
    borderRadius: 24,
    padding: 22,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.25)',
    position: 'relative',
  },
  blob1: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(124,58,237,0.12)',
    top: -50, right: -40,
  },
  blob2: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(59,130,246,0.08)',
    bottom: -30, left: -20,
  },
  heroTop: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8,
  },
  heroLabel: {
    fontSize: 10, color: '#6B7280', fontWeight: '700', letterSpacing: 1.8,
  },
  activeBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(16,185,129,0.12)',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
    gap: 5,
  },
  activeDot: {
    width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981',
  },
  activeBadgeText: { fontSize: 10, color: '#10B981', fontWeight: '700' },

  heroBalance: {
    fontSize: 40, fontWeight: '800', color: '#FFFFFF',
    letterSpacing: -0.5, marginBottom: 4,
  },
  heroSub: { fontSize: 12, color: '#4B5563', marginBottom: 20 },

  heroDivider: {
    height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginBottom: 16,
  },

  heroStats: {
    flexDirection: 'row', alignItems: 'center',
  },
  heroStat: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  heroStatIcon: {
    width: 32, height: 32, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
  },
  heroStatText: {},
  heroStatLabel: {
    fontSize: 9, color: '#4B5563', fontWeight: '700', letterSpacing: 0.8,
  },
  heroStatValue: {
    fontSize: 13, fontWeight: '800', marginTop: 1,
  },
  heroStatDivider: {
    width: 1, height: 32, backgroundColor: 'rgba(255,255,255,0.06)',
    marginHorizontal: 4,
  },

  sectionRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  sectionCount: {
    fontSize: 12, color: '#4B5563', fontWeight: '600',
    backgroundColor: '#1C1C2E', paddingHorizontal: 10,
    paddingVertical: 4, borderRadius: 20,
  },

  filterRow: {
    flexDirection: 'row', gap: 8, marginBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#1C1C2E',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
  },
  filterChipActive: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  filterText: { fontSize: 12, color: '#6B7280', fontWeight: '600' },
  filterTextActive: { color: '#FFFFFF' },

  emptyWrap: {
    alignItems: 'center', paddingTop: 48, paddingBottom: 24,
  },
  emptyIconWrap: {
    width: 72, height: 72, borderRadius: 22,
    backgroundColor: '#1C1C2E',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
  },
  emptyTitle: { fontSize: 16, color: '#D1D5DB', fontWeight: '700', marginBottom: 6 },
  emptyHint: { fontSize: 13, color: '#4B5563', textAlign: 'center', lineHeight: 20 },
});