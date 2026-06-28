import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity, SafeAreaView,
  KeyboardAvoidingView, Platform, Alert, ScrollView, StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIES = [
  { id: 'food', label: 'Makanan', icon: 'fast-food-outline', color: '#F59E0B' },
  { id: 'study', label: 'Kuliah', icon: 'book-outline', color: '#6366F1' },
  { id: 'entertainment', label: 'Hiburan', icon: 'game-controller-outline', color: '#EC4899' },
  { id: 'rent', label: 'Kos', icon: 'home-outline', color: '#10B981' },
  { id: 'transport', label: 'Transport', icon: 'car-outline', color: '#3B82F6' },
  { id: 'other', label: 'Lainnya', icon: 'add-outline', color: '#9CA3AF' },
];

export default function AddTransaction({ navigation, setTransactions }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState(null);

  const formatDisplay = (val) => {
    const num = val.replace(/\D/g, '');
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleAmountChange = (val) => {
    const clean = val.replace(/\./g, '');
    setAmount(clean);
  };

  const handleAdd = () => {
    if (!title || !amount) {
      Alert.alert('Lengkapi Data', 'Harap isi semua kolom input!');
      return;
    }
    const newTransaction = {
      id: Date.now().toString(),
      title,
      amount: parseFloat(amount),
      type,
      category,
      date: 'Hari ini',
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    Alert.alert('Tersimpan!', `Transaksi "${title}" berhasil dicatat.`);
    setTitle('');
    setAmount('');
    setCategory(null);
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          <Text style={styles.header}>Tambah Catatan</Text>

          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[styles.typeBtn, type === 'income' && styles.typeBtnActiveIncome]}
              onPress={() => setType('income')}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-down-outline" size={16} color={type === 'income' ? '#fff' : '#6B7280'} />
              <Text style={[styles.typeText, type === 'income' && styles.typeTextActive]}>Pemasukan</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.typeBtn, type === 'expense' && styles.typeBtnActiveExpense]}
              onPress={() => setType('expense')}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-up-outline" size={16} color={type === 'expense' ? '#fff' : '#6B7280'} />
              <Text style={[styles.typeText, type === 'expense' && styles.typeTextActive]}>Pengeluaran</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.amountCard}>
            <Text style={styles.amountLabel}>IDR</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0"
              placeholderTextColor="#374151"
              value={formatDisplay(amount)}
              onChangeText={handleAmountChange}
              keyboardType="numeric"
            />
          </View>

          <Text style={styles.label}>NAMA TRANSAKSI</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="pencil-outline" size={18} color="#6B7280" style={{ marginRight: 10 }} />
            <TextInput
              style={styles.input}
              placeholder="Contoh: Top Up BCA"
              placeholderTextColor="#374151"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <Text style={styles.label}>KATEGORI</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.catChip,
                  category === cat.id && { borderColor: cat.color, backgroundColor: cat.color + '20' }
                ]}
                onPress={() => setCategory(cat.id === category ? null : cat.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.catIcon, { backgroundColor: cat.color + '20' }]}>
                  <Ionicons name={cat.icon} size={20} color={cat.color} />
                </View>
                <Text style={[styles.catLabel, category === cat.id && { color: cat.color }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleAdd} activeOpacity={0.8}>
            <Text style={styles.saveText}>Simpan Transaksi</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  scroll: { paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 20 : 10, paddingBottom: 40 },

  header: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', marginBottom: 24 },

  typeContainer: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderRadius: 14,
    padding: 4,
    marginBottom: 24,
  },
  typeBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 12, borderRadius: 10, gap: 6,
  },
  typeBtnActiveIncome: { backgroundColor: '#059669' },
  typeBtnActiveExpense: { backgroundColor: '#7C3AED' },
  typeText: { color: '#6B7280', fontWeight: '600', fontSize: 14 },
  typeTextActive: { color: '#fff' },

  amountCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(124, 58, 237, 0.2)',
  },
  amountLabel: { fontSize: 13, color: '#6B7280', fontWeight: '600', letterSpacing: 1, marginBottom: 8 },
  amountInput: { fontSize: 42, fontWeight: '800', color: '#FFFFFF', textAlign: 'center', minWidth: 80 },

  label: { fontSize: 11, color: '#6B7280', fontWeight: '700', letterSpacing: 1.5, marginBottom: 10 },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  input: { flex: 1, fontSize: 15, color: '#FFFFFF', fontWeight: '500' },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 32,
  },
  catChip: {
    width: '30%',
    alignItems: 'center',
    paddingVertical: 14,
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  catIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  catLabel: { fontSize: 12, color: '#6B7280', fontWeight: '600' },

  saveButton: {
    backgroundColor: '#7C3AED',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});